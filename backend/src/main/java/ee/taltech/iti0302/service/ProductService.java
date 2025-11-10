package ee.taltech.iti0302.service;

import ee.taltech.iti0302.dto.ProductCreationRequest;
import ee.taltech.iti0302.dto.ProductCreationResponse;
import ee.taltech.iti0302.entity.Product;
import ee.taltech.iti0302.mapper.ProductMapper;
import ee.taltech.iti0302.repository.OrderRepository;
import ee.taltech.iti0302.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final ProductMapper productMapper;
    private final OrderRepository orderRepository;

    public ProductService(ProductRepository productRepository,
                          ProductMapper productMapper,
                          OrderRepository orderRepository) {
        this.productRepository = productRepository;
        this.productMapper = productMapper;
        this.orderRepository = orderRepository;
    }

    /** Create a new product using DTO-based mapping. */
    @Transactional
    public ProductCreationResponse createProduct(ProductCreationRequest request) {
        if (request.getName() == null || request.getName().isBlank()) {
            throw new IllegalArgumentException("Product name cannot be empty");
        }
        if (request.getPrice() == null || request.getPrice().compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Price must be positive");
        }

        Product product = productMapper.toEntity(request);
        Product saved = productRepository.save(product);

        // MapStruct ignores ordersCount; fill it here
        ProductCreationResponse dto = productMapper.toResponse(saved);
        dto.setOrdersCount(orderRepository.countByProduct_Id(saved.getId()));
        return dto;
    }

    /** Get all products as response DTOs. */
    @Transactional(readOnly = true)
    public List<ProductCreationResponse> getAllProducts() {
        return productRepository.findAll().stream()
            .map(p -> {
                var dto = productMapper.toResponse(p);
                dto.setOrdersCount(orderRepository.countByProduct_Id(p.getId()));
                return dto;
            })
            .toList();
    }
}
