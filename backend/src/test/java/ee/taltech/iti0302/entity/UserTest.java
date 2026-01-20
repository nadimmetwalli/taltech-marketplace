package ee.taltech.iti0302.entity;

import org.junit.jupiter.api.Test;
import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;

class UserTest {

    @Test
    void testUserConstructorSetsFieldsCorrectly() {
        User user = new User("John", "Doe", "john@taltech.ee", "password123");

        assertEquals("John", user.getFirstName());
        assertEquals("Doe", user.getLastName());
        assertEquals("john@taltech.ee", user.getEmail());
        assertEquals("password123", user.getPassword());
        assertNotNull(user.getCreatedAt(), "CreatedAt should be set by constructor");
    }

    @Test
    void testPrePersistSetsCreatedAt() {
        User user = new User();
        // prePersist is usually called by Hibernate, but we can call it manually to test logic
        user.onCreate();

        assertNotNull(user.getCreatedAt());
        // Verify time is recent (within last second)
        assertTrue(user.getCreatedAt().isAfter(LocalDateTime.now().minusSeconds(1)));
    }

    @Test
    void testNoArgsConstructorCreatesEmptyUser() {
        User user = new User();

        assertNull(user.getId());
        assertNull(user.getFirstName());
        assertNull(user.getLastName());
        assertNull(user.getEmail());
        assertNull(user.getPassword());
        assertNull(user.getStoreName());
        assertNull(user.getBio());
    }

    @Test
    void testAllArgsConstructor() {
        LocalDateTime now = LocalDateTime.now();
        User user = new User(1L, "John", "Doe", "john@taltech.ee",
                "password123", "John's Store", "My bio", now);

        assertEquals(1L, user.getId());
        assertEquals("John", user.getFirstName());
        assertEquals("Doe", user.getLastName());
        assertEquals("john@taltech.ee", user.getEmail());
        assertEquals("password123", user.getPassword());
        assertEquals("John's Store", user.getStoreName());
        assertEquals("My bio", user.getBio());
        assertEquals(now, user.getCreatedAt());
    }

    @Test
    void testSettersWorkCorrectly() {
        User user = new User();

        user.setId(5L);
        user.setFirstName("Jane");
        user.setLastName("Smith");
        user.setEmail("jane@taltech.ee");
        user.setPassword("securePass");
        user.setStoreName("Jane's Shop");
        user.setBio("Selling textbooks");

        assertEquals(5L, user.getId());
        assertEquals("Jane", user.getFirstName());
        assertEquals("Smith", user.getLastName());
        assertEquals("jane@taltech.ee", user.getEmail());
        assertEquals("securePass", user.getPassword());
        assertEquals("Jane's Shop", user.getStoreName());
        assertEquals("Selling textbooks", user.getBio());
    }

    @Test
    void testPrePersistDoesNotOverrideExistingCreatedAt() {
        User user = new User();
        LocalDateTime existingTime = LocalDateTime.of(2025, 1, 1, 12, 0);
        user.setCreatedAt(existingTime);

        user.onCreate();

        assertEquals(existingTime, user.getCreatedAt(), "PrePersist should not override existing createdAt");
    }

    @Test
    void testCustomConstructorLeavesStoreNameAndBioNull() {
        User user = new User("John", "Doe", "john@taltech.ee", "password123");

        assertNull(user.getStoreName(), "StoreName should be null after registration");
        assertNull(user.getBio(), "Bio should be null after registration");
        assertNull(user.getId(), "Id should be null before persistence");
    }
}