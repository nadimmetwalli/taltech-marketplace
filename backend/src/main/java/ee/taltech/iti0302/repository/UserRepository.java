package ee.taltech.iti0302.repository;

import ee.taltech.iti0302.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository

public interface UserRepository extends JpaRepository<User, Long> {
    //I am checking if the email already exists (prevents duplicates)
    boolean existsByEmail(String email);

    //Find user by email
    Optional<User> findByEmail(String email);
}
