package ee.taltech.iti0302.dto;

import java.time.LocalDateTime;

public class UserRegistrationResponse {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    // Note: NO password field! Never send passwords back
    private LocalDateTime createdAt;
    
    // Default constructor
    public UserRegistrationResponse() {
    }
    
    // Constructor with parameters
    public UserRegistrationResponse(Long id, String firstName, String lastName, String email, LocalDateTime createdAt) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.createdAt = createdAt;
    }
    
    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
