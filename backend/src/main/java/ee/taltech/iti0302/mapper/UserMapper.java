package ee.taltech.iti0302.mapper;

import ee.taltech.iti0302.dto.UserRegistrationRequest;
import ee.taltech.iti0302.dto.UserRegistrationResponse;
import ee.taltech.iti0302.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {
    
    // Convert DTO to Entity (for saving to database)
    public User toEntity(UserRegistrationRequest request) {
        return new User(
            request.getFirstName(),
            request.getLastName(),
            request.getEmail(),
            request.getPassword()
        );
    }
    
    // Convert Entity to Response DTO (for sending back to frontend)
    public UserRegistrationResponse toResponse(User user) {
        return new UserRegistrationResponse(
            user.getId(),
            user.getFirstName(),
            user.getLastName(),
            user.getEmail(),
            user.getCreatedAt()
        );
    }
}
