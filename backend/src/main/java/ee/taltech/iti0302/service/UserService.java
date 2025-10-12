package ee.taltech.iti0302.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import ee.taltech.iti0302.dto.UserRegistrationRequest;
import ee.taltech.iti0302.dto.UserRegistrationResponse;
import ee.taltech.iti0302.entity.User;
import ee.taltech.iti0302.mapper.UserMapper;
import ee.taltech.iti0302.repository.UserRepository;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private UserMapper userMapper;

    /**
     * Register a new user using DTO-based approach with MapStruct mapping.
     * 
     * @param request the user registration request DTO
     * @return UserRegistrationResponse DTO with created user data
     */
    public UserRegistrationResponse registerUser(UserRegistrationRequest request) {
        // Validate email domain
        if (!request.getEmail().endsWith("@taltech.ee")) {
            throw new IllegalArgumentException("Email must be an @taltech.ee domain");
        }

        // Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }

        // Use MapStruct to convert DTO to entity
        User user = userMapper.toEntity(request);
        
        // Set the encoded password (MapStruct ignores this field)
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // Save the user
        User savedUser = userRepository.save(user);
        
        // Use MapStruct to convert entity back to response DTO
        return userMapper.toResponse(savedUser);
    }

    /**
     * Legacy method for backwards compatibility.
     * Delegates to the new DTO-based method.
     */
    @Deprecated
    public User registerUser(String firstName, String lastName, String email, String password) {
        UserRegistrationRequest request = new UserRegistrationRequest(firstName, lastName, email, password);
        UserRegistrationResponse response = registerUser(request);
        
        // Convert response back to User entity for compatibility
        return userRepository.findByEmail(email).orElseThrow(
            () -> new RuntimeException("User not found after registration")
        );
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
