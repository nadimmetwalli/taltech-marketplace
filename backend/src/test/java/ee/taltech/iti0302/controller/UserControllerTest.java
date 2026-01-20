package ee.taltech.iti0302.controller;

import ee.taltech.iti0302.dto.LoginRequest;
import ee.taltech.iti0302.dto.LoginResponse;
import ee.taltech.iti0302.dto.UserRegistrationRequest;
import ee.taltech.iti0302.dto.UserRegistrationResponse;
import ee.taltech.iti0302.entity.User;
import ee.taltech.iti0302.service.UserService;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

class UserControllerTest {

    @Test
    void registerUser_should_return_201_and_body_on_success() {
        UserService userService = Mockito.mock(UserService.class);

        UserController controller = new UserController();
        // field injection -> set reflectioniga, sest controller kasutab @Autowired fieldi
        setField(controller, "userService", userService);

        UserRegistrationRequest req = new UserRegistrationRequest(
                "Roger",
                "Purtsak",
                "roger@taltech.ee",
                "pw"
        );

        UserRegistrationResponse resp = new UserRegistrationResponse(
                10L,
                "Roger",
                "Purtsak",
                "roger@taltech.ee",
                LocalDateTime.of(2026, 1, 20, 12, 0)
        );

        when(userService.registerUser(req)).thenReturn(resp);

        ResponseEntity<UserRegistrationResponse> out = controller.registerUser(req);

        assertThat(out.getStatusCode()).isEqualTo(HttpStatus.CREATED);
        assertThat(out.getBody()).isNotNull();
        assertThat(out.getBody().getId()).isEqualTo(10L);
        assertThat(out.getBody().getEmail()).isEqualTo("roger@taltech.ee");
    }

    @Test
    void registerUser_should_return_400_on_illegalArgument() {
        UserService userService = Mockito.mock(UserService.class);

        UserController controller = new UserController();
        setField(controller, "userService", userService);

        UserRegistrationRequest req = new UserRegistrationRequest(
                "Roger",
                "Purtsak",
                "roger@taltech.ee",
                "pw"
        );

        when(userService.registerUser(req)).thenThrow(new IllegalArgumentException("bad"));

        ResponseEntity<UserRegistrationResponse> out = controller.registerUser(req);

        assertThat(out.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
        assertThat(out.getBody()).isNull();
    }

    @Test
    void loginUser_should_return_200_and_profile_on_success() {
        UserService userService = Mockito.mock(UserService.class);

        UserController controller = new UserController();
        setField(controller, "userService", userService);

        LoginRequest req = new LoginRequest("roger@taltech.ee", "pw");

        User user = new User();
        user.setId(5L);
        user.setFirstName("Roger");
        user.setLastName("Purtsak");
        user.setEmail("roger@taltech.ee");

        when(userService.authenticateUser("roger@taltech.ee", "pw")).thenReturn(user);

        ResponseEntity<LoginResponse> out = controller.loginUser(req);

        assertThat(out.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(out.getBody()).isNotNull();
        assertThat(out.getBody().getMessage()).isEqualTo("Login successful");
        assertThat(out.getBody().getUser()).isNotNull();
        assertThat(out.getBody().getUser().getId()).isEqualTo(5L);
        assertThat(out.getBody().getUser().getEmail()).isEqualTo("roger@taltech.ee");
    }

    @Test
    void loginUser_should_return_401_and_error_message_on_failure() {
        UserService userService = Mockito.mock(UserService.class);

        UserController controller = new UserController();
        setField(controller, "userService", userService);

        LoginRequest req = new LoginRequest("roger@taltech.ee", "wrong");

        when(userService.authenticateUser("roger@taltech.ee", "wrong"))
                .thenThrow(new IllegalArgumentException("Invalid credentials"));

        ResponseEntity<LoginResponse> out = controller.loginUser(req);

        assertThat(out.getStatusCode()).isEqualTo(HttpStatus.UNAUTHORIZED);
        assertThat(out.getBody()).isNotNull();
        assertThat(out.getBody().getMessage()).isEqualTo("Invalid credentials");
        assertThat(out.getBody().getUser()).isNull();
    }

    // --- helper: field injection testides ---
    private static void setField(Object target, String fieldName, Object value) {
        try {
            var f = target.getClass().getDeclaredField(fieldName);
            f.setAccessible(true);
            f.set(target, value);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}
