package ee.taltech.iti0302.repository;

import ee.taltech.iti0302.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    /**
     * This automatically creates a SQL query like: 
     * SELECT * FROM products WHERE user_id = ?
     */
    List<Product> findByUserId(Long userId);
}