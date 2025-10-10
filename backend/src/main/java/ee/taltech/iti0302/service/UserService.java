package ee.taltech.iti0302.service;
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
}
