package ee.taltech.iti0302.service;

import ee.taltech.iti0302.dto.ProductCreationRequest;
import ee.taltech.iti0302.dto.ProductCreationResponse;
import ee.taltech.iti0302.entity.Product;
import ee.taltech.iti0302.mapper.ProductMapper;
import ee.taltech.iti0302.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProductMapper productMapper;

    /**
     * Create a new product using DTO-based mapping.
     */
    public ProductCreationResponse createProduct(ProductCreationRequest request) {
        // Validation
        if (request.getName() == null || request.getName().isBlank()) {
            throw new IllegalArgumentException("Product name cannot be empty");
        }
        if (request.getPrice() == null || request.getPrice().compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Price must be positive");
        }

        // Use MapStruct to convert DTO → Entity
        Product product = productMapper.toEntity(request);

        // Save to database
        Product savedProduct = productRepository.save(product);

        // Convert Entity → Response DTO
        return productMapper.toResponse(savedProduct);
    }

    /**
     * Get all products as response DTOs.
     */
    public List<ProductCreationResponse> getAllProducts() {
        return productRepository.findAll()
                .stream()
                .map(productMapper::toResponse)
                .toList();
    }
}
