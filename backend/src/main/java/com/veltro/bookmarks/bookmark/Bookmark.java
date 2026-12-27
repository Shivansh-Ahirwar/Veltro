package com.veltro.bookmarks.bookmark;

import com.veltro.bookmarks.category.Category;
import jakarta.persistence.*;
import java.time.Instant;

@Entity @Table(name="bookmarks", indexes={@Index(name="idx_bookmarks_category", columnList="category_id"), @Index(name="idx_bookmarks_favorite", columnList="is_favorite"), @Index(name="idx_bookmarks_created", columnList="created_at")})
public class Bookmark {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false, length=160) private String title;
    @Column(nullable=false, length=2048) private String url;
    @Column(columnDefinition="TEXT") private String description;
    @ManyToOne(fetch=FetchType.LAZY, optional=false) @JoinColumn(name="category_id", nullable=false, foreignKey=@ForeignKey(name="fk_bookmark_category")) private Category category;
    @Column(name="favicon_url", length=2048) private String faviconUrl;
    @Column(name="is_favorite", nullable=false) private boolean favorite;
    @Column(name="created_at", nullable=false, updatable=false) private Instant createdAt;
    @Column(name="updated_at", nullable=false) private Instant updatedAt;
    protected Bookmark() {}
    public Bookmark(String title,String url,String description,Category category,String faviconUrl,boolean favorite){update(title,url,description,category,faviconUrl,favorite);}
    @PrePersist void insertTimestamps(){createdAt=updatedAt=Instant.now();}
    @PreUpdate void updateTimestamp(){updatedAt=Instant.now();}
    public void update(String title,String url,String description,Category category,String faviconUrl,boolean favorite){this.title=title;this.url=url;this.description=description;this.category=category;this.faviconUrl=faviconUrl;this.favorite=favorite;}
    public void setFavorite(boolean value){favorite=value;}
    public Long getId(){return id;} public String getTitle(){return title;} public String getUrl(){return url;} public String getDescription(){return description;}
    public Category getCategory(){return category;} public String getFaviconUrl(){return faviconUrl;} public boolean isFavorite(){return favorite;}
    public Instant getCreatedAt(){return createdAt;} public Instant getUpdatedAt(){return updatedAt;}
}
