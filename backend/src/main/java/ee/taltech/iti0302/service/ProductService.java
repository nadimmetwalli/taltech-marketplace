package ee.taltech.iti0302.service;

import ee.taltech.iti0302.dto.ProductCreationRequest;
import ee.taltech.iti0302.dto.ProductCreationResponse;
import ee.taltech.iti0302.entity.Product;
import ee.taltech.iti0302.mapper.ProductMapper;
import ee.taltech.iti0302.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProductMapper productMapper;

    // Create a product
    public ProductCreationResponse createProduct(String name, String description, java.math.BigDecimal price) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Product name cannot be empty");
        }
        if (price == null || price.compareTo(java.math.BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Price must be positive");
        }

        Product product = new Product(name, description, price);
        Product savedProduct = productRepository.save(product);
        return productMapper.toResponse(savedProduct);
    }

    // Retrieve all products
    public List<ProductCreationResponse> getAllProducts() {
        List<Product> products = productRepository.findAll();
        return products.stream()
                .map(productMapper::toResponse)
                .toList();
    }
}