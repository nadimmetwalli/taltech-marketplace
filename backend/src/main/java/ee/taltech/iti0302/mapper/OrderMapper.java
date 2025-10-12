package ee.taltech.iti0302.mapper;

import ee.taltech.iti0302.dto.OrderResponse;
import ee.taltech.iti0302.entity.Order;
import org.mapstruct.*;

import java.math.BigDecimal;

@Mapper(componentModel = "spring")
public interface OrderMapper {

    @Mappings({
        @Mapping(target = "productId", source = "product.id"),
        @Mapping(target = "productName", source = "product.name"),
        // lineTotal = product.price * quantity
        @Mapping(target = "lineTotal", expression = "java(calcTotal(order))")
    })
    OrderResponse toResponse(Order order);

    default BigDecimal calcTotal(Order order) {
        if (order == null || order.getProduct() == null || order.getProduct().getPrice() == null || order.getQuantity() == null) {
            return BigDecimal.ZERO;
        }
        return order.getProduct().getPrice().multiply(BigDecimal.valueOf(order.getQuantity()));
    }
}
