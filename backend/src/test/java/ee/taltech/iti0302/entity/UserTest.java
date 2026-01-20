package ee.taltech.iti0302.entity;

import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;

class UserTest {

    @Test
    void noArgsConstructor_and_setters_getters_should_work() {
        User u = new User(); // @NoArgsConstructor

        u.setId(1L);
        u.setFirstName("Roger");
        u.setLastName("Purtsak");
        u.setEmail("roger@taltech.ee");
        u.setPassword("secret");
        u.setStoreName("MyStore");
        u.setBio("Bio");
        LocalDateTime t = LocalDateTime.of(2026, 1, 20, 12, 0);
        u.setCreatedAt(t);

        assertThat(u.getId()).isEqualTo(1L);
        assertThat(u.getFirstName()).isEqualTo("Roger");
        assertThat(u.getLastName()).isEqualTo("Purtsak");
        assertThat(u.getEmail()).isEqualTo("roger@taltech.ee");
        assertThat(u.getPassword()).isEqualTo("secret");
        assertThat(u.getStoreName()).isEqualTo("MyStore");
        assertThat(u.getBio()).isEqualTo("Bio");
        assertThat(u.getCreatedAt()).isEqualTo(t);

        // hit @Data -> toString
        assertThat(u.toString()).contains("roger@taltech.ee");
    }

    @Test
    void allArgsConstructor_should_set_all_fields() {
        LocalDateTime t = LocalDateTime.of(2026, 1, 20, 10, 0);

        User u = new User(
                5L,
                "A",
                "B",
                "a@taltech.ee",
                "pw",
                "Store",
                "Bio",
                t
        ); // @AllArgsConstructor

        assertThat(u.getId()).isEqualTo(5L);
        assertThat(u.getFirstName()).isEqualTo("A");
        assertThat(u.getLastName()).isEqualTo("B");
        assertThat(u.getEmail()).isEqualTo("a@taltech.ee");
        assertThat(u.getPassword()).isEqualTo("pw");
        assertThat(u.getStoreName()).isEqualTo("Store");
        assertThat(u.getBio()).isEqualTo("Bio");
        assertThat(u.getCreatedAt()).isEqualTo(t);
    }

    @Test
    void custom_constructor_should_set_createdAt_and_leave_optional_fields_null() {
        User u = new User("First", "Last", "x@taltech.ee", "pw");

        assertThat(u.getFirstName()).isEqualTo("First");
        assertThat(u.getLastName()).isEqualTo("Last");
        assertThat(u.getEmail()).isEqualTo("x@taltech.ee");
        assertThat(u.getPassword()).isEqualTo("pw");

        // custom ctor sets createdAt
        assertThat(u.getCreatedAt()).isNotNull();

        // storeName/bio initially null
        assertThat(u.getStoreName()).isNull();
        assertThat(u.getBio()).isNull();
    }

    @Test
    void prePersist_onCreate_should_set_createdAt_when_null() {
        User u = new User();
        u.setFirstName("F");
        u.setLastName("L");
        u.setEmail("f@taltech.ee");
        u.setPassword("pw");
        u.setCreatedAt(null);

        u.onCreate(); // protected, but same package => ok

        assertThat(u.getCreatedAt()).isNotNull();
    }

    @Test
    void data_equals_hashCode_should_work() {
        LocalDateTime t = LocalDateTime.of(2026, 1, 20, 9, 0);

        User a = new User(1L, "A", "B", "a@taltech.ee", "pw", null, null, t);
        User b = new User(1L, "A", "B", "a@taltech.ee", "pw", null, null, t);

        // hit @Data -> equals/hashCode
        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());
    }

    @Test
void data_equals_hashCode_toString_should_be_covered_more() {
    LocalDateTime t = LocalDateTime.of(2026, 1, 20, 9, 0);

    User a = new User(1L, "A", "B", "a@taltech.ee", "pw", "S", "Bio", t);
    User b = new User(1L, "A", "B", "a@taltech.ee", "pw", "S", "Bio", t);
    User c = new User(2L, "A", "B", "a@taltech.ee", "pw", "S", "Bio", t);

    // equals true
    assertThat(a).isEqualTo(b);
    // equals false branch
    assertThat(a).isNotEqualTo(c);
    // equals false when compared to different type
    assertThat(a.equals("not a user")).isFalse();
    // equals true for self
    assertThat(a.equals(a)).isTrue();

    // hashCode
    assertThat(a.hashCode()).isEqualTo(b.hashCode());

    // toString
    String s = a.toString();
    assertThat(s).contains("a@taltech.ee");
    assertThat(s).contains("firstName=A");
}

@Test
void equals_should_handle_null_and_different_class_branches() {
    LocalDateTime t = LocalDateTime.of(2026, 1, 20, 9, 0);

    User a = new User(1L, "A", "B", "a@taltech.ee", "pw", "S", "Bio", t);

    // equals null branch
    assertThat(a.equals(null)).isFalse();

    // canEqual/different class branch already covered, but keep explicit too
    assertThat(a.equals(new Object())).isFalse();

    // hit setters that maybe weren't used in equality path yet
    a.setStoreName("S2");
    a.setBio("Bio2");
    assertThat(a.getStoreName()).isEqualTo("S2");
    assertThat(a.getBio()).isEqualTo("Bio2");
}

@Test
void prePersist_onCreate_should_not_change_createdAt_when_already_set() {
    User u = new User();
    u.setFirstName("F");
    u.setLastName("L");
    u.setEmail("f@taltech.ee");
    u.setPassword("pw");

    LocalDateTime t = LocalDateTime.of(2026, 1, 20, 12, 0);
    u.setCreatedAt(t);

    u.onCreate(); // should NOT overwrite

    assertThat(u.getCreatedAt()).isEqualTo(t);
}

@Test
void data_equals_should_be_false_when_any_field_differs() {
    LocalDateTime t = LocalDateTime.of(2026, 1, 20, 9, 0);

    User a = new User(1L, "A", "B", "a@taltech.ee", "pw", "S", "Bio", t);
    User b = new User(1L, "A", "B", "a@taltech.ee", "pw", "S", "Bio", t);

    // baseline equals true
    assertThat(a).isEqualTo(b);

    // now flip fields one by one to force different branches in equals()
    b.setBio("Other");
    assertThat(a).isNotEqualTo(b);

    b.setBio("Bio");
    b.setStoreName("OtherStore");
    assertThat(a).isNotEqualTo(b);

    b.setStoreName("S");
    b.setPassword("otherPw");
    assertThat(a).isNotEqualTo(b);

    b.setPassword("pw");
    b.setEmail("other@taltech.ee");
    assertThat(a).isNotEqualTo(b);

    b.setEmail("a@taltech.ee");
    b.setLastName("OtherLast");
    assertThat(a).isNotEqualTo(b);

    b.setLastName("B");
    b.setFirstName("OtherFirst");
    assertThat(a).isNotEqualTo(b);

    b.setFirstName("A");
    b.setId(999L);
    assertThat(a).isNotEqualTo(b);

    b.setId(1L);
    b.setCreatedAt(LocalDateTime.of(2026, 1, 20, 9, 1));
    assertThat(a).isNotEqualTo(b);
}

@Test
void data_equals_hashCode_should_handle_null_fields_paths() {
    // Lombok equals/hashCode has lots of branches for null comparisons
    User a = new User();
    a.setFirstName("A");
    a.setLastName("B");
    a.setEmail("a@taltech.ee");
    a.setPassword("pw");
    a.setStoreName(null);
    a.setBio(null);
    a.setCreatedAt(null);

    User b = new User();
    b.setFirstName("A");
    b.setLastName("B");
    b.setEmail("a@taltech.ee");
    b.setPassword("pw");
    b.setStoreName(null);
    b.setBio(null);
    b.setCreatedAt(null);

    assertThat(a).isEqualTo(b);
    assertThat(a.hashCode()).isEqualTo(b.hashCode());

    // change one null field to non-null to cover additional null-branch
    b.setBio("Bio");
    assertThat(a).isNotEqualTo(b);
}



}
