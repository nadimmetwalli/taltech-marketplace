package ee.taltech.iti0302.dto;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

class ProductUpdateRequestTest {

    @Test
    void noArgsConstructor_and_setters_should_work() {
        ProductUpdateRequest req = new ProductUpdateRequest();

        req.setName("Name");
        req.setDescription("Desc");
        req.setPrice(new BigDecimal("12.34"));

        assertThat(req.getName()).isEqualTo("Name");
        assertThat(req.getDescription()).isEqualTo("Desc");
        assertThat(req.getPrice()).isEqualByComparingTo("12.34");
    }

    @Test
    void allArgsConstructor_and_getters_should_work() {
        ProductUpdateRequest req = new ProductUpdateRequest(
                "N",
                "D",
                new BigDecimal("1.23")
        );

        assertThat(req.getName()).isEqualTo("N");
        assertThat(req.getDescription()).isEqualTo("D");
        assertThat(req.getPrice()).isEqualByComparingTo("1.23");
    }

    @Test
    void equals_hashCode_toString_should_work() {
        ProductUpdateRequest a = new ProductUpdateRequest("N", "D", new BigDecimal("1.00"));
        ProductUpdateRequest b = new ProductUpdateRequest("N", "D", new BigDecimal("1.00"));
        ProductUpdateRequest c = new ProductUpdateRequest("X", "D", new BigDecimal("1.00"));

        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());
        assertThat(a).isNotEqualTo(c);

        assertThat(a.toString()).contains("ProductUpdateRequest");
        assertThat(a.toString()).contains("name=N");
        assertThat(a.toString()).contains("description=D");
    }
}
