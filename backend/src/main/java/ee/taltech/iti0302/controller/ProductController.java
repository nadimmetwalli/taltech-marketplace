package ee.taltech.iti0302.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import ee.taltech.iti0302.dto.ProductCreationRequest;
import ee.taltech.iti0302.dto.ProductCreationResponse;
import ee.taltech.iti0302.service.ProductService;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {

    @Autowired
    private ProductService productService;

    @PostMapping
    public ResponseEntity<ProductCreationResponse> createProduct(@RequestBody ProductCreationRequest request) {
        try {
            // Create product and get response DTO directly from service
            ProductCreationResponse response = productService.createProduct(
                    request.getName(),
                    request.getDescription(),
                    request.getPrice()
            );
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @GetMapping
    public ResponseEntity<List<ProductCreationResponse>> getAllProducts() {
        // Retrieve all products
        List<ProductCreationResponse> response = productService.getAllProducts();
        return ResponseEntity.ok(response);
    }
}