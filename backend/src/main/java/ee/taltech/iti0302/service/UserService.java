package ee.taltech.iti0302.service;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import ee.taltech.iti0302.entity.User;
import ee.taltech.iti0302.repository.UserRepository;

@Service

public class UserService {
    
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public User registerUser(String firstName, String lastName, String email, String password) {
        //Validate email domain
        if (!email.endsWith("@taltech.ee")) {
            throw new IllegalArgumentException("Email must be an @taltech.ee domain");
        }

        //Check if email already exists
        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("Email already exists");
        }

        // Encrypt password
        String encryptedPassword = passwordEncoder.encode(password);

        //Create and save a user
        User user = new User(firstName, lastName, email, encryptedPassword);
        return userRepository.save(user);
    }

    public User authenticateUser(String email, String password) {
        System.out.println("DEBUG: Attempting login for email: " + email);
        
        // Find user by email
        Optional<User> optionalUser = userRepository.findByEmail(email);
        if (!optionalUser.isPresent()) {
            System.out.println("DEBUG: User not found");
            throw new IllegalArgumentException("Invalid email or password");
        }
        User user = optionalUser.get();
        
        // Check password using BCrypt
        if (!passwordEncoder.matches(password, user.getPassword())) {
            System.out.println("DEBUG: Password doesn't match");
            throw new IllegalArgumentException("Invalid email or password");
        }
        
        System.out.println("DEBUG: Login successful for user: " + user.getFirstName());
        return user;
    }
}
