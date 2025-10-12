package ee.taltech.iti0302.dto;

import jakarta.validation.constraints.*;

public class OrderCreateRequest {
    @NotNull
    private Long productId;

    @NotNull @Positive
    private Integer quantity;

    @NotBlank
    private String customerName;

    // getters/setters
    public Long getProductId() { return productId; }
    public void setProductId(Long productId) { this.productId = productId; }
    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
}
