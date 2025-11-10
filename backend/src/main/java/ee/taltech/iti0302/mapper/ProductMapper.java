package ee.taltech.iti0302.mapper;

import ee.taltech.iti0302.dto.ProductCreationRequest;
import ee.taltech.iti0302.dto.ProductCreationResponse;
import ee.taltech.iti0302.entity.Product;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ProductMapper {

    // Request -> Entity (id/createdAt pannakse JPA poolt)
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    Product toEntity(ProductCreationRequest request);

    // Entity -> Response (ordersCount täidame teenuses)
    @Mapping(target = "ordersCount", ignore = true)
    ProductCreationResponse toResponse(Product product);
}
