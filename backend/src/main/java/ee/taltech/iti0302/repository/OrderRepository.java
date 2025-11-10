package ee.taltech.iti0302.repository;

import ee.taltech.iti0302.entity.Order;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> { 
    
    @EntityGraph(attributePaths = "product")
    Optional<Order> findById(Long id);

    @EntityGraph(attributePaths = "product")
    List<Order> findAll();

    long countByProduct_Id(Long productId);
}
