package com.veltro.bookmarks.category;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/categories")
public class CategoryController {
    private final CategoryService service;
    public CategoryController(CategoryService service){this.service=service;}
    @GetMapping public List<CategoryDtos.Response> list(){return service.list();}
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public CategoryDtos.Response create(@Valid @RequestBody CategoryDtos.Request r){return service.create(r);}
    @PutMapping("/{id}") public CategoryDtos.Response rename(@PathVariable Long id,@Valid @RequestBody CategoryDtos.Request r){return service.rename(id,r);}
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){service.delete(id);}
}
