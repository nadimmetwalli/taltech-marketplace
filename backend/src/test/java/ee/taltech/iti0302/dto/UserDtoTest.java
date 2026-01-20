package ee.taltech.iti0302.dto;

import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;

class UserDtoTest {

    @Test
    void userRegistrationRequest_gettersSetters_andAllArgsConstructor() {
        UserRegistrationRequest req = new UserRegistrationRequest("John", "Doe", "john@taltech.ee", "pw");
        assertEquals("John", req.getFirstName());
        assertEquals("Doe", req.getLastName());
        assertEquals("john@taltech.ee", req.getEmail());
        assertEquals("pw", req.getPassword());

        // setters
        req.setFirstName("Jane");
        req.setLastName("Roe");
        req.setEmail("jane@taltech.ee");
        req.setPassword("secret");

        assertEquals("Jane", req.getFirstName());
        assertEquals("Roe", req.getLastName());
        assertEquals("jane@taltech.ee", req.getEmail());
        assertEquals("secret", req.getPassword());
    }

    @Test
    void userRegistrationResponse_basicProperties() {
        LocalDateTime now = LocalDateTime.now();
        UserRegistrationResponse resp = new UserRegistrationResponse(1L, "Ann", "Lee", "ann@taltech.ee", now);

        assertEquals(1L, resp.getId());
        assertEquals("Ann", resp.getFirstName());
        assertEquals("Lee", resp.getLastName());
        assertEquals("ann@taltech.ee", resp.getEmail());
        assertEquals(now, resp.getCreatedAt());
    }
}
