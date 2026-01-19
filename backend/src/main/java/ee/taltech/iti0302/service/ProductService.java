package ee.taltech.iti0302.service;

import ee.taltech.iti0302.dto.ProductCreationRequest;
import ee.taltech.iti0302.dto.ProductCreationResponse;
import ee.taltech.iti0302.dto.ProductUpdateRequest;
import ee.taltech.iti0302.dto.ProductUpdateResponse;
import ee.taltech.iti0302.entity.Product;
import ee.taltech.iti0302.entity.User;
import ee.taltech.iti0302.mapper.ProductMapper;
import ee.taltech.iti0302.repository.OrderRepository;
import ee.taltech.iti0302.repository.ProductRepository;
import ee.taltech.iti0302.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final UserRepository userRepository; // Added
    private final ProductMapper productMapper;
    private final OrderRepository orderRepository;

    public ProductService(ProductRepository productRepository,
                          UserRepository userRepository,
                          ProductMapper productMapper,
                          OrderRepository orderRepository) {
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.productMapper = productMapper;
        this.orderRepository = orderRepository;
    }

    @Transactional
    public ProductCreationResponse createProduct(ProductCreationRequest request) {
        // Find the owner in the database
        User owner = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        Product product = productMapper.toEntity(request);
        product.setUser(owner); // Link the user to the product
        
        Product saved = productRepository.save(product);
        return productMapper.toResponse(saved);
    }

    /** Get all products */
    @Transactional(readOnly = true)
    public List<ProductCreationResponse> getAllProducts() {
        return productRepository.findAll().stream()
                .map(productMapper::toResponse)
                .toList();
    }

    /** NEW: Get products for a specific store */
    @Transactional(readOnly = true)
    public List<ProductCreationResponse> getProductsByUserId(Long userId) {
        return productRepository.findByUserId(userId).stream()
                .map(productMapper::toResponse)
                .toList();
    }

    /** Delete a product by its ID. */
    @Transactional
    public void deleteProduct(Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new IllegalArgumentException("Product not found with id " + productId));

        productRepository.delete(product);
    }

    /** Get product by its ID. */
    public ProductCreationResponse getProductById(Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new IllegalArgumentException("Product not found with id " + productId));

        return productMapper.toResponse(product);
    }

    @Transactional
    public ProductUpdateResponse updateProduct(Long productId, ProductUpdateRequest request) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new IllegalArgumentException("Product not found with id " + productId));

        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());

        productRepository.save(product);

        return new ProductUpdateResponse(
                product.getId(),
                product.getName(),
                product.getDescription(),
                product.getPrice(),
                product.getCreatedAt(),
                0
        );
    }

    /** Search products by name/category and price range */
    @Transactional(readOnly = true)
    public List<ProductCreationResponse> searchProducts(String q, String category, BigDecimal minPrice, BigDecimal maxPrice) {
        String safeQ = (q == null || q.isBlank()) ? "" : q;
        String safeCategory = (category == null || category.isBlank()) ? null : category;

        boolean hasAnyFilter = (safeCategory != null) || !safeQ.isBlank() || minPrice != null || maxPrice != null;

        List<Product> products = hasAnyFilter
                ? productRepository.searchProducts(safeQ, safeCategory, minPrice, maxPrice)
                : productRepository.findAll();

        return products.stream()
                .map(productMapper::toResponse)
                .toList();
    }
}
