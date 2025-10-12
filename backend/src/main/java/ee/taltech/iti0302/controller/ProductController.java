package ee.taltech.iti0302.controller;

import ee.taltech.iti0302.dto.ProductCreationRequest;
import ee.taltech.iti0302.dto.ProductCreationResponse;
import ee.taltech.iti0302.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {

    @Autowired
    private ProductService productService;

    /**
     * Create a new product using DTO-based mapping.
     */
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

    /**
     * Get all products as response DTOs.
     */
    @GetMapping
    public ResponseEntity<List<ProductCreationResponse>> getAllProducts() {
        List<ProductCreationResponse> response = productService.getAllProducts();
        return ResponseEntity.ok(response);
    }
}