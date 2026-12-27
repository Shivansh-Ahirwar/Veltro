package com.veltro.bookmarks.bookmark;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/bookmarks")
public class BookmarkController {
    private final BookmarkService service;
    public BookmarkController(BookmarkService service){this.service=service;}
    @GetMapping public List<BookmarkDtos.Response> list(@RequestParam(required=false) String search,@RequestParam(required=false) Long categoryId,@RequestParam(required=false) Boolean favorite,@RequestParam(defaultValue="recent") String sort,@RequestParam(required=false) String duplicateUrl){return service.list(search,categoryId,favorite,sort,duplicateUrl);}
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public BookmarkDtos.Response create(@Valid @RequestBody BookmarkDtos.Request r){return service.create(r);}
    @GetMapping("/{id}") public BookmarkDtos.Response get(@PathVariable Long id){return service.get(id);}
    @PutMapping("/{id}") public BookmarkDtos.Response update(@PathVariable Long id,@Valid @RequestBody BookmarkDtos.Request r){return service.update(id,r);}
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){service.delete(id);}
    @PatchMapping("/{id}/favorite") public BookmarkDtos.Response toggleFavorite(@PathVariable Long id){return service.toggleFavorite(id);}
}
