package ee.taltech.iti0302.mapper;

import ee.taltech.iti0302.dto.OrderResponse;
import ee.taltech.iti0302.entity.Order;
import ee.taltech.iti0302.entity.Product;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

class OrderMapperTest {

    private final OrderMapper mapper = Mappers.getMapper(OrderMapper.class);

    @Test
    void calcTotal_should_return_zero_when_order_is_null() {
        assertThat(mapper.calcTotal(null)).isEqualByComparingTo(BigDecimal.ZERO);
    }

    @Test
    void calcTotal_should_return_zero_when_product_is_null() {
        Order o = Order.builder()
                .product(null)
                .quantity(1)
                .build();

        assertThat(mapper.calcTotal(o)).isEqualByComparingTo(BigDecimal.ZERO);
    }

    @Test
    void calcTotal_should_return_zero_when_price_is_null() {
        Product p = new Product();
        p.setId(1L);
        p.setName("P");
        p.setPrice(null);

        Order o = Order.builder()
                .product(p)
                .quantity(2)
                .build();

        assertThat(mapper.calcTotal(o)).isEqualByComparingTo(BigDecimal.ZERO);
    }

    @Test
    void calcTotal_should_return_zero_when_quantity_is_null() {
        Product p = new Product();
        p.setId(1L);
        p.setName("P");
        p.setPrice(new BigDecimal("2.50"));

        Order o = Order.builder()
                .product(p)
                .quantity(null)
                .build();

        assertThat(mapper.calcTotal(o)).isEqualByComparingTo(BigDecimal.ZERO);
    }

    @Test
    void calcTotal_should_multiply_price_by_quantity_when_all_present() {
        Product p = new Product();
        p.setId(10L);
        p.setName("Prod");
        p.setPrice(new BigDecimal("2.50"));

        Order o = Order.builder()
                .product(p)
                .quantity(3)
                .build();

        assertThat(mapper.calcTotal(o)).isEqualByComparingTo("7.50");
    }

    @Test
    void toResponse_should_map_product_fields_and_lineTotal() {
        Product p = new Product();
        p.setId(10L);
        p.setName("Prod");
        p.setPrice(new BigDecimal("2.50"));

        Order o = Order.builder()
                .id(99L)
                .product(p)
                .quantity(3)
                .customerName("Buyer")
                .build();

        OrderResponse resp = mapper.toResponse(o);

        assertThat(resp.getProductId()).isEqualTo(10L);
        assertThat(resp.getProductName()).isEqualTo("Prod");
        assertThat(resp.getLineTotal()).isEqualByComparingTo("7.50");
    }
}
