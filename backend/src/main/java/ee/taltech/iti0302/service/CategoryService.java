package ee.taltech.iti0302.service;

import ee.taltech.iti0302.dto.category.*;
import ee.taltech.iti0302.entity.Category;
import ee.taltech.iti0302.mapper.CategoryMapper;
import ee.taltech.iti0302.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class CategoryService {
    
    private final CategoryRepository categoryRepository;
    private final CategoryMapper categoryMapper;
    
    public List<CategoryResponse> getAllCategories() {
        log.info("Fetching all categories");
        List<Category> categories = categoryRepository.findAll();
        log.info("Found {} categories", categories.size());
        List<CategoryResponse> responses = new ArrayList<>();
        for (Category category : categories) {
            CategoryResponse response = categoryMapper.toResponse(category);
            responses.add(response);
        }
        return responses;
    }

    public CategoryResponse getCategoryById(Long id) {
        log.info("Fetching category with id: {}", id);
        Category category = categoryRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Category not found with id: " + id));
        
        log.info("Found category: {}", category.getCategoryName());
        CategoryResponse response = categoryMapper.toResponse(category);
        return response;
    }

    public CategoryResponse createCategory(CategoryRequest request) {
        log.info("Creating new category with name: {}", request.getCategoryName());
        Category category = categoryMapper.toEntity(request);
        category.setCreatedAt(LocalDateTime.now());
        Category savedCategory = categoryRepository.save(category);
        
        log.info("Category created with id: {}", savedCategory.getId());
        CategoryResponse response = categoryMapper.toResponse(savedCategory);
        return response;
    }

    public CategoryResponse updateCategory(Long id, CategoryRequest request) {
        log.info("Updating category with id: {}", id);
        Category category = categoryRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Category not found with id: " + id));
        categoryMapper.updateEntityFromRequest(request, category);
        Category updatedCategory = categoryRepository.save(category);
        
        log.info("Category updated successfully");
        CategoryResponse response = categoryMapper.toResponse(updatedCategory);
        return response;
    }

    public void deleteCategory(Long id) {
        log.info("Deleting category with id: {}", id);
        //Check if it exists
        Category category = categoryRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Category not found with id: " + id));
        
        //delete it
        categoryRepository.deleteById(id);
        log.info("Category deleted successfully");
    }
}