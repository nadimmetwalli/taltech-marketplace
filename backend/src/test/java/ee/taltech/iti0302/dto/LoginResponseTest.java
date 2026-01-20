package ee.taltech.iti0302.dto;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class LoginResponseTest {

    @Test
    void noArgsConstructor_and_setters_getters_should_work() {
        LoginResponse r = new LoginResponse(); // @NoArgsConstructor

        LoginResponse.UserProfile p = new LoginResponse.UserProfile();
        p.setId(1L);
        p.setFirstName("Roger");
        p.setLastName("Purtsak");
        p.setEmail("roger@taltech.ee");

        r.setMessage("ok");
        r.setUser(p);

        assertThat(r.getMessage()).isEqualTo("ok");
        assertThat(r.getUser()).isSameAs(p);

        assertThat(r.toString()).contains("message=ok");
        assertThat(p.toString()).contains("roger@taltech.ee");
    }

    @Test
    void allArgsConstructor_and_data_equals_hashCode_should_work() {
        LoginResponse.UserProfile p1 =
                new LoginResponse.UserProfile(1L, "A", "B", "a@taltech.ee");
        LoginResponse.UserProfile p2 =
                new LoginResponse.UserProfile(1L, "A", "B", "a@taltech.ee");
        LoginResponse.UserProfile p3 =
                new LoginResponse.UserProfile(2L, "A", "B", "a@taltech.ee");

        assertThat(p1).isEqualTo(p2);
        assertThat(p1).isNotEqualTo(p3);
        assertThat(p1.equals("not profile")).isFalse();
        assertThat(p1.equals(p1)).isTrue();
        assertThat(p1.hashCode()).isEqualTo(p2.hashCode());

        LoginResponse a = new LoginResponse("ok", p1);
        LoginResponse b = new LoginResponse("ok", p2);
        LoginResponse c = new LoginResponse("fail", p2);

        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());
        assertThat(a).isNotEqualTo(c);
        assertThat(a.equals("not response")).isFalse();
        assertThat(a.equals(a)).isTrue();
    }

    @Test
    void data_equals_hashCode_should_handle_nulls() {
        LoginResponse.UserProfile pNull1 = new LoginResponse.UserProfile(null, null, null, null);
        LoginResponse.UserProfile pNull2 = new LoginResponse.UserProfile(null, null, null, null);

        assertThat(pNull1).isEqualTo(pNull2);
        assertThat(pNull1.hashCode()).isEqualTo(pNull2.hashCode());

        LoginResponse a = new LoginResponse(null, null);
        LoginResponse b = new LoginResponse(null, null);

        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());

        b.setMessage("x");
        assertThat(a).isNotEqualTo(b);
    }
}
