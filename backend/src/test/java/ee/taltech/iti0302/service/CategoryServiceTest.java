package ee.taltech.iti0302.service;

import ee.taltech.iti0302.dto.category.CategoryRequest;
import ee.taltech.iti0302.dto.category.CategoryResponse;
import ee.taltech.iti0302.entity.Category;
import ee.taltech.iti0302.mapper.CategoryMapper;
import ee.taltech.iti0302.repository.CategoryRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CategoryServiceTest {

    @Mock
    CategoryRepository categoryRepository;

    @Mock
    CategoryMapper categoryMapper;

    @InjectMocks
    CategoryService categoryService;

    Category c1;
    Category c2;

    @BeforeEach
    void setUp() {
        c1 = new Category();
        c1.setId(1L);
        c1.setCategoryName("A");

        c2 = new Category();
        c2.setId(2L);
        c2.setCategoryName("B");
    }

    @Test
    void getAllCategories_should_map_all_and_return_list() {
        when(categoryRepository.findAll()).thenReturn(List.of(c1, c2));

        CategoryResponse r1 = new CategoryResponse();
        r1.setId(1L);
        r1.setCategoryName("A");

        CategoryResponse r2 = new CategoryResponse();
        r2.setId(2L);
        r2.setCategoryName("B");

        when(categoryMapper.toResponse(c1)).thenReturn(r1);
        when(categoryMapper.toResponse(c2)).thenReturn(r2);

        List<CategoryResponse> out = categoryService.getAllCategories();

        assertThat(out).hasSize(2);
        assertThat(out.get(0).getId()).isEqualTo(1L);
        assertThat(out.get(1).getId()).isEqualTo(2L);

        verify(categoryRepository).findAll();
        verify(categoryMapper).toResponse(c1);
        verify(categoryMapper).toResponse(c2);
        verifyNoMoreInteractions(categoryRepository, categoryMapper);
    }

    @Test
    void getCategoryById_should_return_mapped_response_when_found() {
        when(categoryRepository.findById(1L)).thenReturn(Optional.of(c1));

        CategoryResponse resp = new CategoryResponse();
        resp.setId(1L);
        resp.setCategoryName("A");

        when(categoryMapper.toResponse(c1)).thenReturn(resp);

        CategoryResponse out = categoryService.getCategoryById(1L);

        assertThat(out.getId()).isEqualTo(1L);
        assertThat(out.getCategoryName()).isEqualTo("A");

        verify(categoryRepository).findById(1L);
        verify(categoryMapper).toResponse(c1);
        verifyNoMoreInteractions(categoryRepository, categoryMapper);
    }

    @Test
    void getCategoryById_should_throw_when_missing() {
        when(categoryRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> categoryService.getCategoryById(99L))
                .isInstanceOf(RuntimeException.class)
                .hasMessageContaining("Category not found with id: 99");

        verify(categoryRepository).findById(99L);
        verifyNoMoreInteractions(categoryRepository, categoryMapper);
    }

    @Test
    void createCategory_should_set_createdAt_save_and_map_response() {
        CategoryRequest req = new CategoryRequest();
        req.setCategoryName("New");
        req.setDescription("Desc");

        Category entity = new Category();
        entity.setCategoryName("New");
        entity.setDescription("Desc");
        entity.setCreatedAt(null);

        when(categoryMapper.toEntity(req)).thenReturn(entity);

        Category saved = new Category();
        saved.setId(10L);
        saved.setCategoryName("New");
        saved.setDescription("Desc");

        when(categoryRepository.save(any(Category.class))).thenReturn(saved);

        CategoryResponse resp = new CategoryResponse();
        resp.setId(10L);
        resp.setCategoryName("New");

        when(categoryMapper.toResponse(saved)).thenReturn(resp);

        LocalDateTime before = LocalDateTime.now();
        CategoryResponse out = categoryService.createCategory(req);
        LocalDateTime after = LocalDateTime.now();

        assertThat(out.getId()).isEqualTo(10L);
        assertThat(out.getCategoryName()).isEqualTo("New");

        ArgumentCaptor<Category> captor = ArgumentCaptor.forClass(Category.class);
        verify(categoryRepository).save(captor.capture());
        Category toSave = captor.getValue();

        assertThat(toSave.getCreatedAt()).isNotNull();
        assertThat(toSave.getCreatedAt()).isAfterOrEqualTo(before);
        assertThat(toSave.getCreatedAt()).isBeforeOrEqualTo(after);

        verify(categoryMapper).toEntity(req);
        verify(categoryMapper).toResponse(saved);
        verifyNoMoreInteractions(categoryRepository, categoryMapper);
    }

    @Test
    void updateCategory_should_update_via_mapper_save_and_return_response() {
        CategoryRequest req = new CategoryRequest();
        req.setCategoryName("Updated");
        req.setDescription("UpdatedDesc");

        when(categoryRepository.findById(1L)).thenReturn(Optional.of(c1));

        Category updated = new Category();
        updated.setId(1L);
        updated.setCategoryName("Updated");
        updated.setDescription("UpdatedDesc");

        when(categoryRepository.save(c1)).thenReturn(updated);

        CategoryResponse resp = new CategoryResponse();
        resp.setId(1L);
        resp.setCategoryName("Updated");

        when(categoryMapper.toResponse(updated)).thenReturn(resp);

        CategoryResponse out = categoryService.updateCategory(1L, req);

        assertThat(out.getId()).isEqualTo(1L);
        assertThat(out.getCategoryName()).isEqualTo("Updated");

        verify(categoryRepository).findById(1L);
        verify(categoryMapper).updateEntityFromRequest(req, c1);
        verify(categoryRepository).save(c1);
        verify(categoryMapper).toResponse(updated);
        verifyNoMoreInteractions(categoryRepository, categoryMapper);
    }

    @Test
    void updateCategory_should_throw_when_missing() {
        CategoryRequest req = new CategoryRequest();
        req.setCategoryName("X");

        when(categoryRepository.findById(404L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> categoryService.updateCategory(404L, req))
                .isInstanceOf(RuntimeException.class)
                .hasMessageContaining("Category not found with id: 404");

        verify(categoryRepository).findById(404L);
        verifyNoMoreInteractions(categoryRepository, categoryMapper);
    }

    @Test
    void deleteCategory_should_check_exists_then_delete() {
        when(categoryRepository.findById(1L)).thenReturn(Optional.of(c1));

        categoryService.deleteCategory(1L);

        verify(categoryRepository).findById(1L);
        verify(categoryRepository).deleteById(1L);
        verifyNoMoreInteractions(categoryRepository, categoryMapper);
    }

    @Test
    void deleteCategory_should_throw_when_missing_and_not_delete() {
        when(categoryRepository.findById(7L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> categoryService.deleteCategory(7L))
                .isInstanceOf(RuntimeException.class)
                .hasMessageContaining("Category not found with id: 7");

        verify(categoryRepository).findById(7L);
        verify(categoryRepository, never()).deleteById(anyLong());
        verifyNoMoreInteractions(categoryRepository, categoryMapper);
    }
}
