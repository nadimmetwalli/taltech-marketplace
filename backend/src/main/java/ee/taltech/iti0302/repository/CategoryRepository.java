package ee.taltech.iti0302.repository;

import ee.taltech.iti0302.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category, Long> {
}
