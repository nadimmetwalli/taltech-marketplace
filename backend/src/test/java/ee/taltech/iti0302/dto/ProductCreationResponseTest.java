package ee.taltech.iti0302.dto;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;

class ProductCreationResponseTest {

    @Test
    void noArgsConstructor_and_setters_should_work() {
        ProductCreationResponse dto = new ProductCreationResponse();

        LocalDateTime now = LocalDateTime.now();

        dto.setId(1L);
        dto.setName("Name");
        dto.setDescription("Desc");
        dto.setPrice(new BigDecimal("12.34"));
        dto.setImageUrl("http://img");
        dto.setCondition("NEW");
        dto.setHandoverOption("MEETUP");
        dto.setCreatedAt(now);
        dto.setOrdersCount(7L);

        assertThat(dto.getId()).isEqualTo(1L);
        assertThat(dto.getName()).isEqualTo("Name");
        assertThat(dto.getDescription()).isEqualTo("Desc");
        assertThat(dto.getPrice()).isEqualByComparingTo("12.34");
        assertThat(dto.getImageUrl()).isEqualTo("http://img");
        assertThat(dto.getCondition()).isEqualTo("NEW");
        assertThat(dto.getHandoverOption()).isEqualTo("MEETUP");
        assertThat(dto.getCreatedAt()).isEqualTo(now);
        assertThat(dto.getOrdersCount()).isEqualTo(7L);
    }

    @Test
    void allArgsConstructor_and_getters_should_work() {
        LocalDateTime t = LocalDateTime.of(2026, 1, 20, 12, 0);

        ProductCreationResponse dto = new ProductCreationResponse(
                10L,
                "N",
                "D",
                new BigDecimal("1.23"),
                "img",
                "USED",
                "POST",
                t,
                3L
        );

        assertThat(dto.getId()).isEqualTo(10L);
        assertThat(dto.getName()).isEqualTo("N");
        assertThat(dto.getDescription()).isEqualTo("D");
        assertThat(dto.getPrice()).isEqualByComparingTo("1.23");
        assertThat(dto.getImageUrl()).isEqualTo("img");
        assertThat(dto.getCondition()).isEqualTo("USED");
        assertThat(dto.getHandoverOption()).isEqualTo("POST");
        assertThat(dto.getCreatedAt()).isEqualTo(t);
        assertThat(dto.getOrdersCount()).isEqualTo(3L);
    }

    @Test
    void equals_hashCode_toString_should_work() {
        LocalDateTime t = LocalDateTime.of(2026, 1, 1, 0, 0);

        ProductCreationResponse a = new ProductCreationResponse(
                1L, "N", "D", new BigDecimal("1.00"),
                "img", "NEW", "MEET", t, 5L
        );
        ProductCreationResponse b = new ProductCreationResponse(
                1L, "N", "D", new BigDecimal("1.00"),
                "img", "NEW", "MEET", t, 5L
        );
        ProductCreationResponse c = new ProductCreationResponse(
                2L, "N", "D", new BigDecimal("1.00"),
                "img", "NEW", "MEET", t, 5L
        );

        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());
        assertThat(a).isNotEqualTo(c);

        assertThat(a.toString()).contains("ProductCreationResponse");
        assertThat(a.toString()).contains("name=N");
        assertThat(a.toString()).contains("ordersCount=5");
    }
}
