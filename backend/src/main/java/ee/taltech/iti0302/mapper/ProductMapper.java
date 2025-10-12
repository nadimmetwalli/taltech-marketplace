package ee.taltech.iti0302.mapper;

import ee.taltech.iti0302.dto.ProductCreationRequest;
import ee.taltech.iti0302.dto.ProductCreationResponse;
import ee.taltech.iti0302.entity.Product;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

/**
 * MapStruct mapper for converting between Product entities and DTOs.
 * This interface will be automatically implemented by MapStruct at compile time.
 */
@Mapper(componentModel = "spring")
public interface ProductMapper {

    ProductMapper INSTANCE = Mappers.getMapper(ProductMapper.class);

    /**
     * Convert ProductCreationRequest DTO to Product entity.
     * createdAt and id are ignored since they're handled automatically.
     */
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    Product toEntity(ProductCreationRequest request);

    /**
     * Convert Product entity to ProductCreationResponse DTO.
     */
    ProductCreationResponse toResponse(Product product);
}