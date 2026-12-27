package com.veltro.bookmarks.bookmark;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.Instant;

public final class BookmarkDtos {
    private BookmarkDtos() {}
    public record Request(@NotBlank @Size(max=160) String title, @NotBlank @Size(max=2048) String url,
        @Size(max=10000) String description, @NotNull Long categoryId, @Size(max=2048) String faviconUrl, boolean favorite) {}
    public record Response(Long id,String title,String url,String description,Long categoryId,String categoryName,
        String faviconUrl,boolean favorite,Instant createdAt,Instant updatedAt) {
        public static Response from(Bookmark b){return new Response(b.getId(),b.getTitle(),b.getUrl(),b.getDescription(),b.getCategory().getId(),b.getCategory().getName(),b.getFaviconUrl(),b.isFavorite(),b.getCreatedAt(),b.getUpdatedAt());}
    }
}
