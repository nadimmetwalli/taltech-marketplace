package ee.taltech.iti0302.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import ee.taltech.iti0302.dto.LoginRequest;
import ee.taltech.iti0302.dto.UserRegistrationRequest;
import ee.taltech.iti0302.dto.UserRegistrationResponse;
import ee.taltech.iti0302.entity.User;
import ee.taltech.iti0302.service.UserService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private UserService userService;

    private UserRegistrationRequest validRegistrationRequest;
    private UserRegistrationResponse registrationResponse;
    private LoginRequest validLoginRequest;
    private User authenticatedUser;

    @BeforeEach
    void setUp() {
        validRegistrationRequest = new UserRegistrationRequest(
                "John", "Doe", "john@taltech.ee", "password123"
        );

        registrationResponse = new UserRegistrationResponse(
                1L, "John", "Doe", "john@taltech.ee", LocalDateTime.now()
        );

        validLoginRequest = new LoginRequest("john@taltech.ee", "password123");

        authenticatedUser = new User();
        authenticatedUser.setId(1L);
        authenticatedUser.setFirstName("John");
        authenticatedUser.setLastName("Doe");
        authenticatedUser.setEmail("john@taltech.ee");
        authenticatedUser.setPassword("encoded_password");
    }

    // ========== Registration Tests ==========

    @Test
    void registerUser_ReturnsCreated_WhenValidRequest() throws Exception {
        // GIVEN
        when(userService.registerUser(any(UserRegistrationRequest.class)))
                .thenReturn(registrationResponse);

        // WHEN & THEN
        mockMvc.perform(post("/api/users/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRegistrationRequest)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.firstName").value("John"))
                .andExpect(jsonPath("$.lastName").value("Doe"))
                .andExpect(jsonPath("$.email").value("john@taltech.ee"));
    }

    @Test
    void registerUser_ReturnsBadRequest_WhenEmailInvalid() throws Exception {
        // GIVEN
        when(userService.registerUser(any(UserRegistrationRequest.class)))
                .thenThrow(new IllegalArgumentException("Email must be an @taltech.ee domain"));

        UserRegistrationRequest invalidRequest = new UserRegistrationRequest(
                "John", "Doe", "john@gmail.com", "password123"
        );

        // WHEN & THEN
        mockMvc.perform(post("/api/users/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidRequest)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void registerUser_ReturnsBadRequest_WhenEmailExists() throws Exception {
        // GIVEN
        when(userService.registerUser(any(UserRegistrationRequest.class)))
                .thenThrow(new IllegalArgumentException("Email already exists"));

        // WHEN & THEN
        mockMvc.perform(post("/api/users/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRegistrationRequest)))
                .andExpect(status().isBadRequest());
    }

    // ========== Login Tests ==========

    @Test
    void loginUser_ReturnsOk_WhenValidCredentials() throws Exception {
        // GIVEN
        when(userService.authenticateUser(anyString(), anyString()))
                .thenReturn(authenticatedUser);

        // WHEN & THEN
        mockMvc.perform(post("/api/users/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validLoginRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Login successful"))
                .andExpect(jsonPath("$.user.id").value(1))
                .andExpect(jsonPath("$.user.firstName").value("John"))
                .andExpect(jsonPath("$.user.lastName").value("Doe"))
                .andExpect(jsonPath("$.user.email").value("john@taltech.ee"));
    }

    @Test
    void loginUser_ReturnsUnauthorized_WhenInvalidCredentials() throws Exception {
        // GIVEN
        when(userService.authenticateUser(anyString(), anyString()))
                .thenThrow(new IllegalArgumentException("Invalid email or password"));

        // WHEN & THEN
        mockMvc.perform(post("/api/users/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validLoginRequest)))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Invalid email or password"));
    }

    @Test
    void loginUser_ReturnsUnauthorized_WhenUserNotFound() throws Exception {
        // GIVEN
        LoginRequest unknownUserRequest = new LoginRequest("unknown@taltech.ee", "password");
        when(userService.authenticateUser(anyString(), anyString()))
                .thenThrow(new IllegalArgumentException("Invalid email or password"));

        // WHEN & THEN
        mockMvc.perform(post("/api/users/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(unknownUserRequest)))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void loginUser_ReturnsUnauthorized_WhenWrongPassword() throws Exception {
        // GIVEN
        LoginRequest wrongPasswordRequest = new LoginRequest("john@taltech.ee", "wrongpassword");
        when(userService.authenticateUser(anyString(), anyString()))
                .thenThrow(new IllegalArgumentException("Invalid email or password"));

        // WHEN & THEN
        mockMvc.perform(post("/api/users/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(wrongPasswordRequest)))
                .andExpect(status().isUnauthorized());
    }
}
