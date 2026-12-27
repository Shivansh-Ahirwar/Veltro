package com.veltro.bookmarks.category;

import jakarta.persistence.*;
import java.time.Instant;

@Entity @Table(name = "categories", uniqueConstraints = @UniqueConstraint(name="uk_category_name", columnNames="name"))
public class Category {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable=false, length=80) private String name;
    @Column(name="is_default", nullable=false) private boolean isDefault;
    @Column(name="created_at", nullable=false, updatable=false) private Instant createdAt;
    @Column(name="updated_at", nullable=false) private Instant updatedAt;
    protected Category() {}
    public Category(String name, boolean isDefault) { this.name=name; this.isDefault=isDefault; }
    @PrePersist void insertTimestamps() { createdAt=updatedAt=Instant.now(); }
    @PreUpdate void updateTimestamp() { updatedAt=Instant.now(); }
    public Long getId(){return id;} public String getName(){return name;} public boolean isDefault(){return isDefault;}
    public Instant getCreatedAt(){return createdAt;} public Instant getUpdatedAt(){return updatedAt;}
    public void rename(String value){name=value;}
}
