package ee.taltech.iti0302.mapper;

import ee.taltech.iti0302.dto.ProductCreationRequest;
import ee.taltech.iti0302.dto.ProductCreationResponse;
import ee.taltech.iti0302.entity.Product;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class ProductMapper {

    // Convert DTO to Entity (for saving to database)
    public Product toEntity(ProductCreationRequest request) {
        return new Product(
                request.getName(),
                request.getDescription(),
                request.getPrice()
        );
    }

    // Convert Entity to Response DTO (for sending back to frontend)
    public ProductCreationResponse toResponse(Product product) {
        ProductCreationResponse response = new ProductCreationResponse();
        response.setId(product.getId());
        response.setName(product.getName());
        response.setDescription(product.getDescription());
        response.setPrice(product.getPrice());
        response.setCreatedAt(product.getCreatedAt());
        return response;
    }

    // NEW: Convert individual fields to Entity
    public Product toEntity(String name, String description, BigDecimal price) {
        return new Product(name, description, price);
    }
}