package ee.taltech.iti0302.service;

import ee.taltech.iti0302.dto.UserRegistrationRequest;
import ee.taltech.iti0302.dto.UserRegistrationResponse;
import ee.taltech.iti0302.entity.User;
import ee.taltech.iti0302.mapper.UserMapper;
import ee.taltech.iti0302.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class) // Enables Mockito annotations
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private UserMapper userMapper;

    @InjectMocks
    private UserService userService;

    private UserRegistrationRequest validRequest;
    private User userEntity;

    @BeforeEach
    void setUp() {
        validRequest = new UserRegistrationRequest("John", "Doe", "john@taltech.ee", "secret");
        
        userEntity = new User();
        userEntity.setId(1L);
        userEntity.setEmail("john@taltech.ee");
        userEntity.setPassword("encoded_secret");
    }

    @Test
    void registerUser_Success() {
        // GIVEN
        when(userRepository.existsByEmail(validRequest.getEmail())).thenReturn(false);
        when(userMapper.toEntity(validRequest)).thenReturn(userEntity);
        when(passwordEncoder.encode(validRequest.getPassword())).thenReturn("encoded_secret");
        when(userRepository.save(any(User.class))).thenReturn(userEntity);
        
        UserRegistrationResponse expectedResponse = new UserRegistrationResponse(1L, "John", "Doe", "john@taltech.ee", LocalDateTime.now());
        when(userMapper.toResponse(userEntity)).thenReturn(expectedResponse);

        // WHEN
        UserRegistrationResponse response = userService.registerUser(validRequest);

        // THEN
        assertNotNull(response);
        verify(userRepository).save(any(User.class)); // Verify save was called
    }

    @Test
    void registerUser_ThrowsError_WhenEmailNotTalTech() {
        // GIVEN
        UserRegistrationRequest badRequest = new UserRegistrationRequest("John", "Doe", "john@gmail.com", "secret");

        // WHEN & THEN
        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
            userService.registerUser(badRequest);
        });

        assertEquals("Email must be an @taltech.ee domain", exception.getMessage());
        verify(userRepository, never()).save(any()); // Ensure we never saved to DB
    }

    @Test
    void registerUser_ThrowsError_WhenEmailExists() {
        // GIVEN
        when(userRepository.existsByEmail(validRequest.getEmail())).thenReturn(true);

        // WHEN & THEN
        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
            userService.registerUser(validRequest);
        });

        assertEquals("Email already exists", exception.getMessage());
        verify(userRepository, never()).save(any());
    }

    @Test
    void authenticateUser_Success() {
        // GIVEN
        String email = "john@taltech.ee";
        String rawPassword = "password123";
        
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(userEntity));
        when(passwordEncoder.matches(rawPassword, userEntity.getPassword())).thenReturn(true);

        // WHEN
        User result = userService.authenticateUser(email, rawPassword);

        // THEN
        assertNotNull(result);
        assertEquals(email, result.getEmail());
    }

    @Test
    void authenticateUser_Fails_WrongPassword() {
        // GIVEN
        String email = "john@taltech.ee";
        String wrongPassword = "wrong";
        
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(userEntity));
        when(passwordEncoder.matches(wrongPassword, userEntity.getPassword())).thenReturn(false);

        // WHEN & THEN
        assertThrows(IllegalArgumentException.class, () -> {
            userService.authenticateUser(email, wrongPassword);
        });
    }

    @Test
    void authenticateUser_Fails_UserNotFound() {
        // GIVEN
        String email = "unknown@taltech.ee";
        String password = "password123";

        when(userRepository.findByEmail(email)).thenReturn(Optional.empty());

        // WHEN & THEN
        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
            userService.authenticateUser(email, password);
        });

        assertEquals("Invalid email or password", exception.getMessage());
    }

    @Test
    void registerUser_EncodesPassword() {
        // GIVEN
        when(userRepository.existsByEmail(validRequest.getEmail())).thenReturn(false);
        when(userMapper.toEntity(validRequest)).thenReturn(userEntity);
        when(passwordEncoder.encode("secret")).thenReturn("encoded_secret");
        when(userRepository.save(any(User.class))).thenReturn(userEntity);
        when(userMapper.toResponse(userEntity)).thenReturn(
                new UserRegistrationResponse(1L, "John", "Doe", "john@taltech.ee", LocalDateTime.now())
        );

        // WHEN
        userService.registerUser(validRequest);

        // THEN
        verify(passwordEncoder).encode("secret");
    }

    @Test
    void registerUser_ThrowsError_WhenEmailIsNull() {
        // GIVEN
        UserRegistrationRequest nullEmailRequest = new UserRegistrationRequest("John", "Doe", null, "secret");

        // WHEN & THEN
        assertThrows(NullPointerException.class, () -> {
            userService.registerUser(nullEmailRequest);
        });
    }
}