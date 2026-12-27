package com.veltro.bookmarks.category;

import com.veltro.bookmarks.bookmark.BookmarkRepository;
import com.veltro.bookmarks.common.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class CategoryService {
    private final CategoryRepository categories; private final BookmarkRepository bookmarks;
    public CategoryService(CategoryRepository categories,BookmarkRepository bookmarks){this.categories=categories;this.bookmarks=bookmarks;}
    @Transactional(readOnly=true) public List<CategoryDtos.Response> list(){return categories.findAll().stream().map(CategoryDtos.Response::from).toList();}
    @Transactional public CategoryDtos.Response create(CategoryDtos.Request r){String name=r.name().trim();if(categories.existsByNameIgnoreCase(name))throw new ConflictException("A category with this name already exists.");return CategoryDtos.Response.from(categories.save(new Category(name,false)));}
    @Transactional public CategoryDtos.Response rename(Long id,CategoryDtos.Request r){Category c=categories.findById(id).orElseThrow(()->new NotFoundException("Category not found."));if(c.isDefault())throw new ConflictException("Predefined categories cannot be renamed.");String name=r.name().trim();if(categories.existsByNameIgnoreCase(name))throw new ConflictException("A category with this name already exists.");c.rename(name);return CategoryDtos.Response.from(c);}
    @Transactional public void delete(Long id){Category c=categories.findById(id).orElseThrow(()->new NotFoundException("Category not found."));if(c.isDefault())throw new ConflictException("Predefined categories cannot be deleted.");Category others=categories.findByNameIgnoreCase("Others").orElseThrow(()->new IllegalStateException("Fallback category is missing."));bookmarks.reassignCategory(id,others);categories.delete(c);}
}
