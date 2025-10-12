package ee.taltech.iti0302.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class ProductCreationResponse {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price; // Exact decimal representation
    private LocalDateTime createdAt;

    // Default constructor (required for frameworks like Jackson)
    public ProductCreationResponse() {
    }

    // Constructor with parameters (useful for mapping or tests)
    public ProductCreationResponse(Long id, String name, String description, BigDecimal price, LocalDateTime createdAt) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.createdAt = createdAt;
    }

    // Getters and Setters
    public Long getId() {return id;}
    public void setId(Long id) {this.id = id;}

    public String getName() {return name;}
    public void setName(String name) {this.name = name;}

    public String getDescription() {return description;}
    public void setDescription(String description) {this.description = description;}

    public BigDecimal getPrice() {return price;}
    public void setPrice(BigDecimal price) {this.price = price;}

    public LocalDateTime getCreatedAt() {return createdAt;}
    public void setCreatedAt(LocalDateTime createdAt) {this.createdAt = createdAt;}
}