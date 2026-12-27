package com.veltro.bookmarks.bookmark;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import com.veltro.bookmarks.category.Category;

public interface BookmarkRepository extends JpaRepository<Bookmark,Long>, JpaSpecificationExecutor<Bookmark> {
    @Modifying @Query("update Bookmark b set b.category=:target, b.updatedAt=CURRENT_TIMESTAMP where b.category.id=:fromId")
    void reassignCategory(@Param("fromId") Long fromId,@Param("target") Category target);
}
