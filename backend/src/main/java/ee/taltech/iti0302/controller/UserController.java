package ee.taltech.iti0302.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import ee.taltech.iti0302.dto.UserRegistrationRequest;
import ee.taltech.iti0302.dto.UserRegistrationResponse;
import ee.taltech.iti0302.entity.User;
import ee.taltech.iti0302.mapper.UserMapper;
import ee.taltech.iti0302.service.UserService;
import ee.taltech.iti0302.dto.LoginRequest;
import ee.taltech.iti0302.dto.LoginResponse;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private UserMapper userMapper;
    
    @PostMapping("/register")
    public ResponseEntity<UserRegistrationResponse> registerUser(@RequestBody UserRegistrationRequest request) {
        try {
            // Register the user
            User user = userService.registerUser(
                request.getFirstName(),
                request.getLastName(), 
                request.getEmail(),
                request.getPassword()
            );
            
            // Convert to response DTO
            UserRegistrationResponse response = userMapper.toResponse(user);
            
            // Return 201 Created with user data
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
            
        } catch (IllegalArgumentException e) {
            // Return 400 Bad Request for validation errors
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> loginUser(@RequestBody LoginRequest loginRequest) {
        try {
            //Authenticate user
            User user = userService.authenticateUser(loginRequest.getEmail(), loginRequest.getPassword());

            //Create user profile for response
            LoginResponse.UserProfile userProfile = new LoginResponse.UserProfile(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail()
            );

            //Create success response
            LoginResponse response = new LoginResponse("Login successful", userProfile);

            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            //Return error response
            LoginResponse errorResponse = new LoginResponse(e.getMessage(), null);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse);
        }
    }

}
