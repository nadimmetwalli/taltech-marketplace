package ee.taltech.iti0302.mapper;

import ee.taltech.iti0302.dto.UserRegistrationRequest;
import ee.taltech.iti0302.dto.UserRegistrationResponse;
import ee.taltech.iti0302.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

/**
 * MapStruct mapper for converting between User entities and DTOs.
 * This interface is automatically implemented by MapStruct at compile time.
 */
@Mapper(componentModel = "spring")
public interface UserMapper {

    UserMapper INSTANCE = Mappers.getMapper(UserMapper.class);

    /**
     * Convert UserRegistrationRequest DTO to User entity.
     * Password mapping is excluded as it needs special handling (encoding).
     * 
     * @param request the registration request DTO
     * @return User entity with mapped fields
     */
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "password", ignore = true)  // Password needs special encoding
    @Mapping(target = "createdAt", ignore = true) // Will be set automatically by database
    User toEntity(UserRegistrationRequest request);

    /**
     * Convert User entity to UserRegistrationResponse DTO.
     * Password is automatically excluded as it doesn't exist in the response DTO.
     * 
     * @param user the User entity
     * @return UserRegistrationResponse DTO
     */
    UserRegistrationResponse toRegistrationResponse(User user);

    /**
     * Convert User entity to basic user response (can be extended for other DTOs).
     * 
     * @param user the User entity
     * @return UserRegistrationResponse DTO
     */
    default UserRegistrationResponse toResponse(User user) {
        return toRegistrationResponse(user);
    }
}
