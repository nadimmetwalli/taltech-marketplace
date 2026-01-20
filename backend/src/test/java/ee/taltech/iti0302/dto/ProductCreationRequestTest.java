package ee.taltech.iti0302.dto;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

class ProductCreationRequestTest {

    @Test
    void noArgsConstructor_and_setters_should_work() {
        ProductCreationRequest dto = new ProductCreationRequest();

        dto.setName("Name");
        dto.setDescription("Desc");
        dto.setPrice(new BigDecimal("12.34"));
        dto.setImageUrl("http://img");
        dto.setCondition("NEW");
        dto.setHandoverOption("MEETUP");
        dto.setUserId(99L);

        assertThat(dto.getName()).isEqualTo("Name");
        assertThat(dto.getDescription()).isEqualTo("Desc");
        assertThat(dto.getPrice()).isEqualByComparingTo("12.34");
        assertThat(dto.getImageUrl()).isEqualTo("http://img");
        assertThat(dto.getCondition()).isEqualTo("NEW");
        assertThat(dto.getHandoverOption()).isEqualTo("MEETUP");
        assertThat(dto.getUserId()).isEqualTo(99L);
    }

    @Test
    void allArgsConstructor_and_getters_should_work() {
        ProductCreationRequest dto = new ProductCreationRequest(
                "N",
                "D",
                new BigDecimal("1.23"),
                "img",
                "USED",
                "POST",
                10L
        );

        assertThat(dto.getName()).isEqualTo("N");
        assertThat(dto.getDescription()).isEqualTo("D");
        assertThat(dto.getPrice()).isEqualByComparingTo("1.23");
        assertThat(dto.getImageUrl()).isEqualTo("img");
        assertThat(dto.getCondition()).isEqualTo("USED");
        assertThat(dto.getHandoverOption()).isEqualTo("POST");
        assertThat(dto.getUserId()).isEqualTo(10L);
    }

    @Test
    void equals_hashCode_toString_should_work() {
        ProductCreationRequest a = new ProductCreationRequest(
                "N", "D", new BigDecimal("1.00"),
                "img", "NEW", "MEET", 5L
        );
        ProductCreationRequest b = new ProductCreationRequest(
                "N", "D", new BigDecimal("1.00"),
                "img", "NEW", "MEET", 5L
        );
        ProductCreationRequest c = new ProductCreationRequest(
                "X", "D", new BigDecimal("1.00"),
                "img", "NEW", "MEET", 5L
        );

        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());
        assertThat(a).isNotEqualTo(c);

        assertThat(a.toString()).contains("ProductCreationRequest");
        assertThat(a.toString()).contains("name=N");
        assertThat(a.toString()).contains("userId=5");
    }
}
