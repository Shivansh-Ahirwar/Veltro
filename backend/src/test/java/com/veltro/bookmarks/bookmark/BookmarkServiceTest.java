package com.veltro.bookmarks.bookmark;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class BookmarkServiceTest {
    @Test void normalizeAddsHttpsAndPreservesPath(){
        assertEquals("https://example.com/reading",BookmarkService.normalizeUrl("example.com/reading"));
    }
    @Test void normalizeDoesNotCollapseDifferentPaths(){
        assertNotEquals(BookmarkService.normalizeUrl("https://example.com/a"),BookmarkService.normalizeUrl("https://example.com/b"));
    }
    @Test void rejectsNonWebSchemes(){
        assertThrows(IllegalArgumentException.class,()->BookmarkService.normalizeUrl("ftp://example.com/file"));
    }
}
