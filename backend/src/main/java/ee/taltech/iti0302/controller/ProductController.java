package ee.taltech.iti0302.controller;

import ee.taltech.iti0302.dto.*;
import ee.taltech.iti0302.entity.Order;
import ee.taltech.iti0302.service.OrderService;
import ee.taltech.iti0302.service.ProductService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {

    private ProductService productService;
    private final OrderService orderService;

    public ProductController(ProductService productService, OrderService orderService) {
        this.productService = productService;
        this.orderService = orderService;
    }

    @GetMapping("/{id}/orders-count")
    public long ordersCount(@PathVariable Long id) {
    return orderService.countByProduct(id);
    }


    @PostMapping("/{productId}/orders")
    public ResponseEntity<OrderResponse> quickOrder(@PathVariable Long productId) {
        var resp = orderService.createQuick(productId);
        return ResponseEntity.created(URI.create("/orders/" + resp.getId())).body(resp);
    }

    /** Create a new product using DTO-based mapping. */
    @PostMapping
    public ResponseEntity<ProductCreationResponse> createProduct(@RequestBody ProductCreationRequest request) {
        try {
            // Use DTO-based service method (handled by MapStruct mapper)
            ProductCreationResponse response = productService.createProduct(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    /** Get all products as response DTOs with optional filters. */
    @GetMapping
    public ResponseEntity<List<ProductCreationResponse>> getAllProducts(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) java.math.BigDecimal minPrice,
            @RequestParam(required = false) java.math.BigDecimal maxPrice) {

        boolean hasQ = q != null && !q.isBlank();
        boolean hasCategory = category != null && !category.isBlank();
        boolean hasMin = minPrice != null;
        boolean hasMax = maxPrice != null;

        if (hasQ || hasCategory || hasMin || hasMax) {
            return ResponseEntity.ok(productService.searchProducts(q, category, minPrice, maxPrice));
        }
        return ResponseEntity.ok(productService.getAllProducts());
    }

    /** Delete a product by its ID. */
    @DeleteMapping("/{productId}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long productId) {
        try {
            productService.deleteProduct(productId);
            return ResponseEntity.noContent().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    /** Get a single product by its ID. */
    @GetMapping("/{productId}")
    public ResponseEntity<ProductCreationResponse> getProductById(@PathVariable Long productId) {
        try {
            ProductCreationResponse response = productService.getProductById(productId);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ProductCreationResponse>> getProductsByUser(@PathVariable Long userId) {
    List<ProductCreationResponse> response = productService.getProductsByUserId(userId);
    return ResponseEntity.ok(response);
    }

    /** Update an existing product by its ID. */
    @PutMapping("/{productId}")
    public ResponseEntity<ProductUpdateResponse> updateProduct(
            @PathVariable Long productId,
            @RequestBody ProductUpdateRequest request) {

        try {
            ProductUpdateResponse response = productService.updateProduct(productId, request);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }
}