package ee.taltech.iti0302.entity;

import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;

class UserEntityTest {

    @Test
    void registrationConstructor_setsFields_andInitializesCreatedAt() {
        User user = new User("Alice", "Smith", "alice@taltech.ee", "raw");

        assertEquals("Alice", user.getFirstName());
        assertEquals("Smith", user.getLastName());
        assertEquals("alice@taltech.ee", user.getEmail());
        assertEquals("raw", user.getPassword());
        assertNotNull(user.getCreatedAt(), "createdAt should be initialized in constructor");
    }

    @Test
    void onCreate_setsCreatedAt_whenNull() {
        User user = new User();
        assertNull(user.getCreatedAt());

        // protected method is accessible from same package in tests
        user.onCreate();

        assertNotNull(user.getCreatedAt());
        assertTrue(user.getCreatedAt().isBefore(LocalDateTime.now().plusSeconds(1)));
    }
}
