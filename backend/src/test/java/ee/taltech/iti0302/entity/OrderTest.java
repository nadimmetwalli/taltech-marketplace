package ee.taltech.iti0302.entity;

import org.junit.jupiter.api.Test;

import java.time.Instant;

import static org.assertj.core.api.Assertions.assertThat;

class OrderTest {

    @Test
    void noArgsConstructor_should_create_instance() {
        Order o = new Order(); // hits @NoArgsConstructor
        assertThat(o).isNotNull();
    }

    @Test
    void allArgsConstructor_should_set_all_fields() {
        Product p = new Product();
        Instant fixed = Instant.parse("2020-01-01T00:00:00Z");

        Order o = new Order(1L, p, 2, "Buyer", fixed); // hits @AllArgsConstructor
        assertThat(o.getId()).isEqualTo(1L);
        assertThat(o.getProduct()).isSameAs(p);
        assertThat(o.getQuantity()).isEqualTo(2);
        assertThat(o.getCustomerName()).isEqualTo("Buyer");
        assertThat(o.getCreatedAt()).isEqualTo(fixed);
    }

    @Test
    void builder_should_set_createdAt_by_default() {
        Order o = Order.builder()
                .quantity(1)
                .customerName("Buyer")
                .product(new Product())
                .build(); // hits @Builder + @Builder.Default path

        assertThat(o.getCreatedAt()).isNotNull();
    }

    @Test
    void builder_should_allow_overriding_createdAt_even_null_and_onCreate_should_fix_it() {
        // This hits the "explicitly set createdAt" path in builder (even if null)
        Order o = Order.builder()
                .quantity(1)
                .customerName("Buyer")
                .product(new Product())
                .createdAt(null)
                .build();

        assertThat(o.getCreatedAt()).isNull();

        // Then hits @PrePersist guard branch
        o.onCreate();
        assertThat(o.getCreatedAt()).isNotNull();
    }

    @Test
    void onCreate_should_not_override_createdAt_when_already_set() {
        Instant fixed = Instant.parse("2020-01-01T00:00:00Z");

        Order o = new Order();
        o.setCreatedAt(fixed);

        o.onCreate();

        assertThat(o.getCreatedAt()).isEqualTo(fixed);
    }
}
