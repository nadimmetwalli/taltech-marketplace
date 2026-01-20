package ee.taltech.iti0302.mapper;

import ee.taltech.iti0302.dto.UserRegistrationRequest;
import ee.taltech.iti0302.dto.UserRegistrationResponse;
import ee.taltech.iti0302.entity.User;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;

class UserMapperTest {

    private final UserMapper mapper = Mappers.getMapper(UserMapper.class);

    @Test
    void toEntity_should_map_fields_and_ignore_id_password_createdAt() {
        UserRegistrationRequest req = new UserRegistrationRequest();
        req.setEmail("test@taltech.ee");
        req.setFirstName("Roger");
        req.setLastName("Purtsak");

        User entity = mapper.toEntity(req);

        assertThat(entity).isNotNull();
        // mapped
        assertThat(entity.getEmail()).isEqualTo("test@taltech.ee");
        assertThat(entity.getFirstName()).isEqualTo("Roger");
        assertThat(entity.getLastName()).isEqualTo("Purtsak");

        // ignored
        assertThat(entity.getId()).isNull();
        assertThat(entity.getPassword()).isNull();
        assertThat(entity.getCreatedAt()).isNull();
    }

    @Test
    void toRegistrationResponse_should_map_fields() {
        User u = new User();
        u.setId(10L);
        u.setEmail("x@taltech.ee");

        u.setFirstName("A");
        u.setLastName("B");
        u.setStoreName("Store");
        u.setBio("Bio");
        u.setCreatedAt(LocalDateTime.now());

        UserRegistrationResponse resp = mapper.toRegistrationResponse(u);

        assertThat(resp).isNotNull();
        assertThat(resp.getId()).isEqualTo(10L);
        assertThat(resp.getEmail()).isEqualTo("x@taltech.ee");

        assertThat(resp.getFirstName()).isEqualTo("A");
        assertThat(resp.getLastName()).isEqualTo("B");

        // kui response DTO-s need väljad olemas:
        // assertThat(resp.getStoreName()).isEqualTo("Store");
        // assertThat(resp.getBio()).isEqualTo("Bio");
    }

    @Test
    void toResponse_should_delegate_toRegistrationResponse() {
        User u = new User();
        u.setId(7L);
        u.setEmail("a@taltech.ee");

        UserRegistrationResponse resp = mapper.toResponse(u);

        assertThat(resp).isNotNull();
        assertThat(resp.getId()).isEqualTo(7L);
        assertThat(resp.getEmail()).isEqualTo("a@taltech.ee");
    }
}
