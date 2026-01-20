package ee.taltech.iti0302.dto;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class UserRegistrationRequestTest {

    @Test
    void noArgsConstructor_and_setters_getters_should_work() {
        UserRegistrationRequest r = new UserRegistrationRequest(); // @NoArgsConstructor

        r.setFirstName("Roger");
        r.setLastName("Purtsak");
        r.setEmail("roger@taltech.ee");
        r.setPassword("secret");

        assertThat(r.getFirstName()).isEqualTo("Roger");
        assertThat(r.getLastName()).isEqualTo("Purtsak");
        assertThat(r.getEmail()).isEqualTo("roger@taltech.ee");
        assertThat(r.getPassword()).isEqualTo("secret");

        // hit @Data -> toString
        assertThat(r.toString()).contains("roger@taltech.ee");
    }

    @Test
    void allArgsConstructor_and_data_equals_hashCode_should_work() {
        UserRegistrationRequest a = new UserRegistrationRequest(
                "A", "B", "a@taltech.ee", "pw"
        ); // @AllArgsConstructor

        UserRegistrationRequest b = new UserRegistrationRequest(
                "A", "B", "a@taltech.ee", "pw"
        );

        UserRegistrationRequest c = new UserRegistrationRequest(
                "A", "B", "a@taltech.ee", "different"
        );

        assertThat(a.getFirstName()).isEqualTo("A");
        assertThat(a.getLastName()).isEqualTo("B");
        assertThat(a.getEmail()).isEqualTo("a@taltech.ee");
        assertThat(a.getPassword()).isEqualTo("pw");

        // hit @Data -> equals/hashCode branches
        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());

        assertThat(a).isNotEqualTo(c);
        assertThat(a.equals("not a dto")).isFalse();
        assertThat(a.equals(a)).isTrue();
    }

    @Test
    void data_equals_hashCode_should_handle_nulls() {
        UserRegistrationRequest a = new UserRegistrationRequest();
        a.setFirstName(null);
        a.setLastName(null);
        a.setEmail(null);
        a.setPassword(null);

        UserRegistrationRequest b = new UserRegistrationRequest();
        b.setFirstName(null);
        b.setLastName(null);
        b.setEmail(null);
        b.setPassword(null);

        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());

        // flip one null -> non-null
        b.setEmail("x@taltech.ee");
        assertThat(a).isNotEqualTo(b);
    }
}
