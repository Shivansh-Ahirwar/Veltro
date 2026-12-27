package com.veltro.bookmarks.category;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.Instant;

public final class CategoryDtos {
    private CategoryDtos() {}
    public record Request(@NotBlank @Size(max=80) String name) {}
    public record Response(Long id,String name,boolean isDefault,Instant createdAt,Instant updatedAt) {
        public static Response from(Category c){return new Response(c.getId(),c.getName(),c.isDefault(),c.getCreatedAt(),c.getUpdatedAt());}
    }
}
