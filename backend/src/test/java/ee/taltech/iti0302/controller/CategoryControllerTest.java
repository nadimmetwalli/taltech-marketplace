package ee.taltech.iti0302.controller;

import ee.taltech.iti0302.dto.category.CategoryRequest;
import ee.taltech.iti0302.dto.category.CategoryResponse;
import ee.taltech.iti0302.service.CategoryService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;
import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(CategoryController.class)
@AutoConfigureMockMvc(addFilters = false) // <-- IMPORTANT: disables Spring Security for this test
class CategoryControllerTest {

    @Autowired
    MockMvc mockMvc;

    @MockBean
    CategoryService categoryService;

    @Test
    void getAllCategories_should_return_200_and_array() throws Exception {
        when(categoryService.getAllCategories()).thenReturn(List.of(
                new CategoryResponse(1L, "Cat1", "Desc1", LocalDateTime.now()),
                new CategoryResponse(2L, "Cat2", "Desc2", LocalDateTime.now())
        ));

        mockMvc.perform(get("/api/categories"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].categoryName").value("Cat1"))
                .andExpect(jsonPath("$[1].id").value(2));

        verify(categoryService, times(1)).getAllCategories();
        verifyNoMoreInteractions(categoryService);
    }

    @Test
    void getCategoryById_should_return_200_and_object() throws Exception {
        when(categoryService.getCategoryById(5L))
                .thenReturn(new CategoryResponse(5L, "Name", "Desc", LocalDateTime.now()));

        mockMvc.perform(get("/api/categories/5"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.id").value(5))
                .andExpect(jsonPath("$.categoryName").value("Name"));

        verify(categoryService).getCategoryById(5L);
        verifyNoMoreInteractions(categoryService);
    }

    @Test
    void createCategory_should_return_201() throws Exception {
        when(categoryService.createCategory(any(CategoryRequest.class)))
                .thenReturn(new CategoryResponse(10L, "New", "D", LocalDateTime.now()));

        mockMvc.perform(post("/api/categories")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"categoryName":"New","description":"D"}
                                """))
                .andExpect(status().isCreated())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.id").value(10))
                .andExpect(jsonPath("$.categoryName").value("New"));

        verify(categoryService).createCategory(any(CategoryRequest.class));
        verifyNoMoreInteractions(categoryService);
    }

    @Test
    void updateCategory_should_return_200() throws Exception {
        when(categoryService.updateCategory(eq(7L), any(CategoryRequest.class)))
                .thenReturn(new CategoryResponse(7L, "Upd", "D2", LocalDateTime.now()));

        mockMvc.perform(put("/api/categories/7")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"categoryName":"Upd","description":"D2"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(7))
                .andExpect(jsonPath("$.categoryName").value("Upd"));

        verify(categoryService).updateCategory(eq(7L), any(CategoryRequest.class));
        verifyNoMoreInteractions(categoryService);
    }

    @Test
    void deleteCategory_should_return_204() throws Exception {
        doNothing().when(categoryService).deleteCategory(9L);

        mockMvc.perform(delete("/api/categories/9"))
                .andExpect(status().isNoContent());

        verify(categoryService).deleteCategory(9L);
        verifyNoMoreInteractions(categoryService);
    }
}
