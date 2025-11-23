# Database Diagram

Mermaid entity-relationship overview of current JPA entities.

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    PRODUCT ||--o{ ORDER : referenced
    CATEGORY ||--o{ PRODUCT : classifies

    USER {
        Long id PK
        String first_name
        String last_name
        String email UNIQUE
        String password
        LocalDateTime created_at
    }
    PRODUCT {
        Long id PK
        String name
        String description
        BigDecimal price
        LocalDateTime created_at
        Long category_id FK
    }
    CATEGORY {
        Long id PK
        String category_name
        String description
        LocalDateTime created_at
    }
    ORDER {
        Long id PK
        Long product_id FK
        Integer quantity
        String customer_name
        Instant created_at
    }
```

## Notes
- `PRODUCT.category_id` inferred (entity currently lacks the relation; add `@ManyToOne Category` if needed).
- Relationships shown: User -> Order (logical; current code stores `customerName` string only). To normalize, introduce a `@ManyToOne User user` field.
- Adjust Liquibase changelog to match any schema refactors.

## Suggested Enhancements
1. Replace `customerName` in `Order` with foreign key to `User`.
2. Add explicit `@ManyToOne` Category relation inside `Product` if categorization used.
3. Add indices: email (unique), product_id (orders), category_id (products).
