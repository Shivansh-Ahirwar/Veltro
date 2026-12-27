package com.veltro.bookmarks.bookmark;

import com.veltro.bookmarks.category.*;
import com.veltro.bookmarks.common.NotFoundException;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.net.URI;
import java.util.*;

@Service
public class BookmarkService {
    private final BookmarkRepository bookmarks; private final CategoryRepository categories;
    public BookmarkService(BookmarkRepository bookmarks,CategoryRepository categories){this.bookmarks=bookmarks;this.categories=categories;}
    @Transactional(readOnly=true) public List<BookmarkDtos.Response> list(String search,Long categoryId,Boolean favorite,String sort,String duplicateUrl){
        Specification<Bookmark> spec=(root,q,cb)->{List<Predicate> p=new ArrayList<>();
            if(categoryId!=null)p.add(cb.equal(root.get("category").get("id"),categoryId));
            if(favorite!=null)p.add(cb.equal(root.get("favorite"),favorite));
            if(search!=null&&!search.isBlank()){String like="%"+search.trim().toLowerCase()+"%";p.add(cb.or(cb.like(cb.lower(root.get("title")),like),cb.like(cb.lower(root.get("url")),like),cb.like(cb.lower(root.get("description")),like),cb.like(cb.lower(root.get("category").get("name")),like)));}
            if(duplicateUrl!=null&&!duplicateUrl.isBlank())p.add(cb.equal(root.get("url"),normalizeUrl(duplicateUrl)));
            return cb.and(p.toArray(Predicate[]::new));};
        Sort ordering=switch(sort==null?"recent":sort){case "oldest"->Sort.by("createdAt").ascending();case "alphabetical"->Sort.by("title").ascending();default->Sort.by("createdAt").descending();};
        return bookmarks.findAll(spec,ordering).stream().map(BookmarkDtos.Response::from).toList();
    }
    @Transactional(readOnly=true) public BookmarkDtos.Response get(Long id){return BookmarkDtos.Response.from(find(id));}
    @Transactional public BookmarkDtos.Response create(BookmarkDtos.Request r){return BookmarkDtos.Response.from(bookmarks.save(new Bookmark(clean(r.title()),normalizeUrl(r.url()),r.description(),category(r.categoryId()),r.faviconUrl(),r.favorite())));}
    @Transactional public BookmarkDtos.Response update(Long id,BookmarkDtos.Request r){Bookmark b=find(id);b.update(clean(r.title()),normalizeUrl(r.url()),r.description(),category(r.categoryId()),r.faviconUrl(),r.favorite());return BookmarkDtos.Response.from(b);}
    @Transactional public void delete(Long id){bookmarks.delete(find(id));}
    @Transactional public BookmarkDtos.Response toggleFavorite(Long id){Bookmark b=find(id);b.setFavorite(!b.isFavorite());return BookmarkDtos.Response.from(b);}
    private Bookmark find(Long id){return bookmarks.findById(id).orElseThrow(()->new NotFoundException("Bookmark not found."));}
    private Category category(Long id){return categories.findById(id).orElseThrow(()->new NotFoundException("Category not found."));}
    private String clean(String value){return value.trim();}
    public static String normalizeUrl(String raw) {
        try {
            if (raw == null || raw.isBlank()) {
                throw new IllegalArgumentException("Enter a valid website URL.");
            }

            String value = raw.trim();

            if (value.matches("(?i)^https?://.*")) {
                // Keep existing HTTP/HTTPS URLs
            } else if (value.contains("://")) {
                throw new IllegalArgumentException(
                    "URL must start with http:// or https://."
                );
            } else {
                value = "https://" + value;
            }

            URI u = URI.create(value);
            String scheme = u.getScheme().toLowerCase();
            String host = u.getHost();

            if (host == null || !host.contains(".")) {
                throw new IllegalArgumentException("Enter a valid website URL.");
            }

            return new URI(
                scheme,
                u.getUserInfo(),
                host.toLowerCase(),
                u.getPort(),
                u.getPath() == null || u.getPath().isEmpty() ? "/" : u.getPath(),
                u.getQuery(),
                u.getFragment()
            ).toString();

        } catch (java.net.URISyntaxException | IllegalArgumentException e) {
            if (e instanceof IllegalArgumentException ia) {
                throw ia;
            }
            throw new IllegalArgumentException("Enter a valid website URL.");
        }
    }
}
