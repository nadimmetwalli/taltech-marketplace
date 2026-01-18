package ee.taltech.iti0302.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
@Data                       // generates getters, setters, toString, equals, hashCode
@NoArgsConstructor           // generates Product()
@AllArgsConstructor          // generates Product(all fields)
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;
    private BigDecimal price;
    private String condition;
    private String handoverOption;
    private String imageUrl;
    private LocalDateTime createdAt;

    @Column(name="category")
    private String category;

    /**
     * This links the product to a specific user (the owner).
     * Many products can belong to one user.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    public Product(String name, String description, BigDecimal price, String imageUrl, User user) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.imageUrl = imageUrl;
        this.condition = condition;
        this.handoverOption = handoverOption;
        this.user = user;
        this.createdAt = LocalDateTime.now();
    }

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }
}