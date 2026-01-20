package ee.taltech.iti0302.entity;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;

class ProductTest {

    @Test
    void noArgsConstructor_and_setters_should_work() {
        Product p = new Product();
        p.setId(1L);
        p.setName("N");
        p.setDescription("D");
        p.setPrice(new BigDecimal("1.23"));
        p.setCondition("NEW");
        p.setHandoverOption("MEETUP");
        p.setImageUrl("img");
        p.setCategory("Cat");

        User u = new User();
        u.setId(9L);
        p.setUser(u);

        LocalDateTime t = LocalDateTime.of(2025, 1, 1, 12, 0);
        p.setCreatedAt(t);

        assertThat(p.getId()).isEqualTo(1L);
        assertThat(p.getName()).isEqualTo("N");
        assertThat(p.getDescription()).isEqualTo("D");
        assertThat(p.getPrice()).isEqualByComparingTo("1.23");
        assertThat(p.getCondition()).isEqualTo("NEW");
        assertThat(p.getHandoverOption()).isEqualTo("MEETUP");
        assertThat(p.getImageUrl()).isEqualTo("img");
        assertThat(p.getCategory()).isEqualTo("Cat");
        assertThat(p.getUser()).isSameAs(u);
        assertThat(p.getCreatedAt()).isEqualTo(t);
    }

    @Test
    void allArgsConstructor_should_set_all_fields() {
        User u = new User();
        u.setId(7L);

        LocalDateTime created = LocalDateTime.of(2024, 12, 31, 23, 59);

        Product p = new Product(
                2L,
                "Name",
                "Desc",
                new BigDecimal("9.99"),
                "USED",
                "POST",
                "http://img",
                created,
                "Electronics",
                u
        );

        assertThat(p.getId()).isEqualTo(2L);
        assertThat(p.getName()).isEqualTo("Name");
        assertThat(p.getDescription()).isEqualTo("Desc");
        assertThat(p.getPrice()).isEqualByComparingTo("9.99");
        assertThat(p.getCondition()).isEqualTo("USED");
        assertThat(p.getHandoverOption()).isEqualTo("POST");
        assertThat(p.getImageUrl()).isEqualTo("http://img");
        assertThat(p.getCreatedAt()).isEqualTo(created);
        assertThat(p.getCategory()).isEqualTo("Electronics");
        assertThat(p.getUser()).isSameAs(u);
    }

    @Test
    void convenienceConstructor_should_set_basic_fields_and_createdAt() {
        User u = new User();
        u.setId(1L);

        Product p = new Product("P", "desc", new BigDecimal("1.23"), "img", u);

        assertThat(p.getName()).isEqualTo("P");
        assertThat(p.getDescription()).isEqualTo("desc");
        assertThat(p.getPrice()).isEqualByComparingTo("1.23");
        assertThat(p.getImageUrl()).isEqualTo("img");
        assertThat(p.getUser()).isSameAs(u);

        // createdAt is set in constructor
        assertThat(p.getCreatedAt()).isNotNull();
    }

    @Test
    void onCreate_should_set_createdAt_when_null() {
        Product p = new Product();
        p.setCreatedAt(null);

        p.onCreate();

        assertThat(p.getCreatedAt()).isNotNull();
    }

    @Test
    void onCreate_should_not_override_createdAt_when_already_set() {
        Product p = new Product();
        LocalDateTime t = LocalDateTime.of(2020, 1, 1, 0, 0);
        p.setCreatedAt(t);

        p.onCreate();

        assertThat(p.getCreatedAt()).isEqualTo(t);
    }

    @Test
    void equals_hashCode_should_work_for_same_field_values() {
        User u = new User();
        u.setId(5L);

        LocalDateTime created = LocalDateTime.of(2024, 1, 1, 10, 0);

        Product a = new Product(
                99L, "N", "D", new BigDecimal("1.00"),
                "NEW", "MEET", "img", created, "Cat", u
        );

        Product b = new Product(
                99L, "N", "D", new BigDecimal("1.00"),
                "NEW", "MEET", "img", created, "Cat", u
        );

        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());
        assertThat(a.toString()).contains("Product");
    }

        // --- Lombok @Data coverage (equals/hashCode/toString) branchid ---

    static class ProductChild extends Product {
        @Override
        protected boolean canEqual(Object other) {
            return false; // sunnib equals() canEqual-haru false peale
        }
    }

    @Test
    void equals_should_handle_self_null_and_other_type() {
        Product p = new Product();
        assertThat(p.equals(p)).isTrue();          // self
        assertThat(p.equals(null)).isFalse();      // null
        assertThat(p.equals("x")).isFalse();       // other type
    }

    @Test
    void equals_should_hit_canEqual_false_branch() {
        Product base = new Product();
        base.setId(1L);

        ProductChild child = new ProductChild();
        child.setId(1L);

        // base.equals(child) -> child.canEqual(base) = false -> return false
        assertThat(base.equals(child)).isFalse();
    }

    @Test
    void equals_and_hashCode_should_work_with_null_fields() {
        Product a = new Product();
        Product b = new Product();

        // kõik fieldid null -> Lombok equals peaks true olema
        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());
    }

    @Test
    void equals_should_be_false_when_some_field_differs() {
        Product a = new Product();
        a.setId(1L);
        a.setName("A");

        Product b = new Product();
        b.setId(1L);
        b.setName("B"); // erinevus

        assertThat(a).isNotEqualTo(b);
    }

    @Test
    void toString_should_be_executed() {
        Product p = new Product();
        p.setId(1L);
        p.setName("N");
        String s = p.toString();

        assertThat(s).contains("Product");
        assertThat(s).contains("id=1");
        assertThat(s).contains("name=N");
    }

}
