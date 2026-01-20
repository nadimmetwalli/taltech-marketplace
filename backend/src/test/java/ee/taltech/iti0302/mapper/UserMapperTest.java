package ee.taltech.iti0302.mapper;

import ee.taltech.iti0302.dto.UserRegistrationRequest;
import ee.taltech.iti0302.dto.UserRegistrationResponse;
import ee.taltech.iti0302.entity.User;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;

class UserMapperTest {

    private final UserMapper mapper = Mappers.getMapper(UserMapper.class);

    @Test
    void toEntity_ignoresIdPasswordAndCreatedAt_andMapsNamesAndEmail() {
        UserRegistrationRequest req = new UserRegistrationRequest("Alice", "Smith", "alice@taltech.ee", "secret");

        User entity = mapper.toEntity(req);

        assertNotNull(entity);
        assertNull(entity.getId(), "id should be ignored on mapping from request");
        assertNull(entity.getPassword(), "password must be ignored (encoded later in service)");
        assertNull(entity.getCreatedAt(), "createdAt should not be set by mapper");
        assertEquals("Alice", entity.getFirstName());
        assertEquals("Smith", entity.getLastName());
        assertEquals("alice@taltech.ee", entity.getEmail());
    }

    @Test
    void toRegistrationResponse_mapsAllPublicFields() {
        User user = new User();
        user.setId(10L);
        user.setFirstName("Bob");
        user.setLastName("Brown");
        user.setEmail("bob@taltech.ee");
        user.setPassword("encoded");
        user.setCreatedAt(LocalDateTime.now());

        UserRegistrationResponse dto = mapper.toRegistrationResponse(user);

        assertNotNull(dto);
        assertEquals(10L, dto.getId());
        assertEquals("Bob", dto.getFirstName());
        assertEquals("Brown", dto.getLastName());
        assertEquals("bob@taltech.ee", dto.getEmail());
        assertNotNull(dto.getCreatedAt());
    }
}
