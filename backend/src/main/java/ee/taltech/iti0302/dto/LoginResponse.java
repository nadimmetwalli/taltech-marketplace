package ee.taltech.iti0302.dto;

public class LoginResponse {
    private String message;
    private UserProfile user;

    //Default constructor
    public LoginResponse() {
    }

    //Constructor with parameters
    public LoginResponse(String message, UserProfile user) {
        this.message = message;
        this.user = user;
    }

    // Getters and setters
    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public UserProfile getUser() {
        return user;
    }

    public void setUser(UserProfile user) {
        this.user = user;
    }

    //Inner class for user profile
    public static class UserProfile {
        private Long id;
        private String firstName;
        private String lastName;
        private String email;

        public UserProfile() {}

        public UserProfile(Long id, String firstName, String lastName, String email) {
            this.id = id;
            this.firstName = firstName;
            this.lastName = lastName;
            this.email = email;
        }

        //Getters and setters
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        
        public String getFirstName() { return firstName; }
        public void setFirstName(String firstName) { this.firstName = firstName; }
        
        public String getLastName() { return lastName; }
        public void setLastName(String lastName) { this.lastName = lastName; }
        
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
    }
}
