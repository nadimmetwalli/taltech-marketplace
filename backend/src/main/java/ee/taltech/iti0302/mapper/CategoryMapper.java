package ee.taltech.iti0302.mapper;

import ee.taltech.iti0302.dto.category.*;
import ee.taltech.iti0302.entity.Category;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface CategoryMapper {
    
    // Method 1: Convert Entity → Response DTO
    CategoryResponse toResponse(Category category);
    
    // Method 2: Convert Request DTO → Entity
    Category toEntity(CategoryRequest request);
    
    // Method 3: Update existing entity from Request DTO
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    void updateEntityFromRequest(CategoryRequest request, @MappingTarget Category category);
}
