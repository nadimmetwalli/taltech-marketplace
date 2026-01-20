package ee.taltech.iti0302.dto;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class LoginRequestTest {

    @Test
    void noArgsConstructor_and_setters_getters_should_work() {
        LoginRequest r = new LoginRequest(); // @NoArgsConstructor

        r.setEmail("roger@taltech.ee");
        r.setPassword("secret");

        assertThat(r.getEmail()).isEqualTo("roger@taltech.ee");
        assertThat(r.getPassword()).isEqualTo("secret");

        // hit @Data -> toString
        assertThat(r.toString()).contains("roger@taltech.ee");
    }

    @Test
    void allArgsConstructor_and_data_equals_hashCode_should_work() {
        LoginRequest a = new LoginRequest("a@taltech.ee", "pw"); // @AllArgsConstructor
        LoginRequest b = new LoginRequest("a@taltech.ee", "pw");
        LoginRequest c = new LoginRequest("a@taltech.ee", "different");

        assertThat(a.getEmail()).isEqualTo("a@taltech.ee");
        assertThat(a.getPassword()).isEqualTo("pw");

        // equals true
        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());

        // equals false branch
        assertThat(a).isNotEqualTo(c);
        assertThat(a.equals("not a dto")).isFalse();
        assertThat(a.equals(a)).isTrue();
    }

    @Test
    void data_equals_hashCode_should_handle_nulls() {
        LoginRequest a = new LoginRequest(null, null);
        LoginRequest b = new LoginRequest(null, null);

        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());

        b.setEmail("x@taltech.ee");
        assertThat(a).isNotEqualTo(b);
    }
}
