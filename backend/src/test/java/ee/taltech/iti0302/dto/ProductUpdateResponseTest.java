package ee.taltech.iti0302.dto;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;

class ProductUpdateResponseTest {

    @Test
    void lombok_data_should_cover_getters_setters_equals_hashCode_toString() {
        LocalDateTime ts = LocalDateTime.of(2020, 1, 1, 12, 0);
        BigDecimal price = new BigDecimal("9.99");

        ProductUpdateResponse a = new ProductUpdateResponse();
        a.setId(1L);
        a.setName("N");
        a.setDescription("D");
        a.setPrice(price);
        a.setCreatedAt(ts);
        a.setOrdersCount(5);

        assertThat(a.getId()).isEqualTo(1L);
        assertThat(a.getName()).isEqualTo("N");
        assertThat(a.getDescription()).isEqualTo("D");
        assertThat(a.getPrice()).isEqualByComparingTo("9.99");
        assertThat(a.getCreatedAt()).isEqualTo(ts);
        assertThat(a.getOrdersCount()).isEqualTo(5);

        // all-args ctor + equals/hashCode
        ProductUpdateResponse b = new ProductUpdateResponse(1L, "N", "D", new BigDecimal("9.99"), ts, 5);
        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());

        // different field -> not equal
        ProductUpdateResponse c = new ProductUpdateResponse(2L, "N", "D", new BigDecimal("9.99"), ts, 5);
        assertThat(a).isNotEqualTo(c);

        // toString executed
        String s = a.toString();
        assertThat(s).contains("ProductUpdateResponse");
        assertThat(s).contains("id=1");
        assertThat(s).contains("name=N");
    }

    @Test
    void equals_should_handle_self_null_and_other_type() {
        ProductUpdateResponse x = new ProductUpdateResponse();
        assertThat(x.equals(x)).isTrue();
        assertThat(x.equals(null)).isFalse();
        assertThat(x.equals("nope")).isFalse();
    }
}
