package ee.taltech.iti0302.dto;

import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;

class UserRegistrationResponseTest {

    @Test
    void noArgsConstructor_and_setters_getters_should_work() {
        UserRegistrationResponse r = new UserRegistrationResponse(); // @NoArgsConstructor

        LocalDateTime t = LocalDateTime.of(2026, 1, 20, 12, 0);

        r.setId(1L);
        r.setFirstName("Roger");
        r.setLastName("Purtsak");
        r.setEmail("roger@taltech.ee");
        r.setCreatedAt(t);

        assertThat(r.getId()).isEqualTo(1L);
        assertThat(r.getFirstName()).isEqualTo("Roger");
        assertThat(r.getLastName()).isEqualTo("Purtsak");
        assertThat(r.getEmail()).isEqualTo("roger@taltech.ee");
        assertThat(r.getCreatedAt()).isEqualTo(t);

        // hit @Data -> toString
        assertThat(r.toString()).contains("roger@taltech.ee");
    }

    @Test
    void allArgsConstructor_should_set_all_fields_and_data_equals_hashCode() {
        LocalDateTime t = LocalDateTime.of(2026, 1, 20, 10, 0);

        UserRegistrationResponse a = new UserRegistrationResponse(
                5L, "A", "B", "a@taltech.ee", t
        ); // @AllArgsConstructor

        UserRegistrationResponse b = new UserRegistrationResponse(
                5L, "A", "B", "a@taltech.ee", t
        );

        UserRegistrationResponse c = new UserRegistrationResponse(
                6L, "A", "B", "a@taltech.ee", t
        );

        assertThat(a.getId()).isEqualTo(5L);
        assertThat(a.getFirstName()).isEqualTo("A");
        assertThat(a.getLastName()).isEqualTo("B");
        assertThat(a.getEmail()).isEqualTo("a@taltech.ee");
        assertThat(a.getCreatedAt()).isEqualTo(t);

        // hit @Data -> equals/hashCode branches
        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());

        assertThat(a).isNotEqualTo(c);
        assertThat(a.equals("not a dto")).isFalse();
        assertThat(a.equals(a)).isTrue();
    }

    @Test
    void data_equals_hashCode_should_handle_nulls() {
        UserRegistrationResponse a = new UserRegistrationResponse();
        a.setId(1L);
        a.setFirstName(null);
        a.setLastName(null);
        a.setEmail(null);
        a.setCreatedAt(null);

        UserRegistrationResponse b = new UserRegistrationResponse();
        b.setId(1L);
        b.setFirstName(null);
        b.setLastName(null);
        b.setEmail(null);
        b.setCreatedAt(null);

        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());

        // flip one null -> non-null to hit more branches
        b.setEmail("x@taltech.ee");
        assertThat(a).isNotEqualTo(b);
    }
}
