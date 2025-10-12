package ee.taltech.iti0302.dto;

import java.math.BigDecimal;

public class ProductCreationRequest {
    private String name;
    private String description;
    private BigDecimal price;  // Exact decimal representation

    // Default constructor (needed by Jackson)
    public ProductCreationRequest() {
    }

    // Constructor with parameters (useful for testing or manual creation)
    public ProductCreationRequest(String name, String description, BigDecimal price) {
        this.name = name;
        this.description = description;
        this.price = price;
    }

    // Getters and Setters
    public String getName() {return name;}

    public void setName(String name) {this.name = name;}

    public String getDescription() {return description;}

    public void setDescription(String description) {this.description = description;}

    public BigDecimal getPrice() {return price;}

    public void setPrice(BigDecimal price) {this.price = price;}
}
