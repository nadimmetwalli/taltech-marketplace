package ee.taltech.iti0302.dto;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.Instant;

import static org.assertj.core.api.Assertions.assertThat;

class OrderResponseTest {

    @Test
    void getters_and_setters_should_work() {
        OrderResponse dto = new OrderResponse();

        Instant ts = Instant.parse("2020-01-01T00:00:00Z");
        BigDecimal total = new BigDecimal("12.34");

        dto.setId(1L);
        dto.setProductId(10L);
        dto.setProductName("Product");
        dto.setQuantity(3);
        dto.setLineTotal(total);
        dto.setCreatedAt(ts);

        assertThat(dto.getId()).isEqualTo(1L);
        assertThat(dto.getProductId()).isEqualTo(10L);
        assertThat(dto.getProductName()).isEqualTo("Product");
        assertThat(dto.getQuantity()).isEqualTo(3);
        assertThat(dto.getLineTotal()).isEqualByComparingTo("12.34");
        assertThat(dto.getCreatedAt()).isEqualTo(ts);
    }
}
