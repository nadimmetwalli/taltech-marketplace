package ee.taltech.iti0302.service;

import ee.taltech.iti0302.dto.OrderCreateRequest;
import ee.taltech.iti0302.dto.OrderResponse;
import ee.taltech.iti0302.entity.Order;
import ee.taltech.iti0302.entity.Product;
import ee.taltech.iti0302.mapper.OrderMapper;
import ee.taltech.iti0302.repository.OrderRepository;
import ee.taltech.iti0302.repository.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class OrderServiceTest {

    @Mock
    OrderRepository orderRepository;

    @Mock
    ProductRepository productRepository;

    @Mock
    OrderMapper orderMapper;

    @InjectMocks
    OrderService orderService;

    Product product;

    @BeforeEach
    void setUp() {
        product = new Product();
        product.setId(11L);
        product.setName("p");
        product.setPrice(new BigDecimal("3.50"));
    }

    @Test
    void createQuick_should_create_order_and_map_response() {
        // given
        when(productRepository.findById(11L)).thenReturn(Optional.of(product));

        Order saved = Order.builder()
                .id(100L)
                .product(product)
                .quantity(1)
                .customerName("Ostleja")
                .build();

        when(orderRepository.save(any(Order.class))).thenReturn(saved);

        OrderResponse mapped = new OrderResponse();
        when(orderMapper.toResponse(saved)).thenReturn(mapped);

        // when
        OrderResponse resp = orderService.createQuick(11L);

        // then
        assertThat(resp).isSameAs(mapped);

        ArgumentCaptor<Order> captor = ArgumentCaptor.forClass(Order.class);
        verify(orderRepository).save(captor.capture());

        Order toSave = captor.getValue();
        assertThat(toSave.getProduct()).isSameAs(product);
        assertThat(toSave.getQuantity()).isEqualTo(1);
        assertThat(toSave.getCustomerName()).isEqualTo("Ostleja");

        verify(orderMapper).toResponse(saved);
    }

    @Test
    void create_should_create_order_from_request_and_map_response() {
        // given
        when(productRepository.findById(11L)).thenReturn(Optional.of(product));

        OrderCreateRequest req = new OrderCreateRequest();
        req.setProductId(11L);
        req.setQuantity(3);
        req.setCustomerName("Buyer");

        Order saved = Order.builder()
                .id(101L)
                .product(product)
                .quantity(3)
                .customerName("Buyer")
                .build();

        when(orderRepository.save(any(Order.class))).thenReturn(saved);

        OrderResponse mapped = new OrderResponse();
        when(orderMapper.toResponse(saved)).thenReturn(mapped);

        // when
        OrderResponse resp = orderService.create(req);

        // then
        assertThat(resp).isSameAs(mapped);

        ArgumentCaptor<Order> captor = ArgumentCaptor.forClass(Order.class);
        verify(orderRepository).save(captor.capture());

        Order toSave = captor.getValue();
        assertThat(toSave.getProduct()).isSameAs(product);
        assertThat(toSave.getQuantity()).isEqualTo(3);
        assertThat(toSave.getCustomerName()).isEqualTo("Buyer");

        verify(orderMapper).toResponse(saved);
    }

    @Test
    void create_should_throw_when_product_missing() {
        when(productRepository.findById(99L)).thenReturn(Optional.empty());

        OrderCreateRequest req = new OrderCreateRequest();
        req.setProductId(99L);
        req.setQuantity(1);
        req.setCustomerName("X");

        assertThatThrownBy(() -> orderService.create(req))
                .isInstanceOf(ResponseStatusException.class);
    }

    @Test
    void list_should_map_all_orders() {
        // given
        Order o1 = Order.builder().id(1L).product(product).quantity(1).customerName("A").build();
        Order o2 = Order.builder().id(2L).product(product).quantity(2).customerName("B").build();
        when(orderRepository.findAll()).thenReturn(List.of(o1, o2));

        OrderResponse r1 = new OrderResponse();
        OrderResponse r2 = new OrderResponse();
        when(orderMapper.toResponse(o1)).thenReturn(r1);
        when(orderMapper.toResponse(o2)).thenReturn(r2);

        // when
        List<OrderResponse> result = orderService.list();

        // then
        assertThat(result).containsExactly(r1, r2);
        verify(orderRepository).findAll();
        verify(orderMapper).toResponse(o1);
        verify(orderMapper).toResponse(o2);
    }

    @Test
    void delete_should_call_repository_deleteById() {
        orderService.delete(55L);
        verify(orderRepository).deleteById(55L);
    }

    @Test
    void countByProduct_should_return_repository_value() {
        when(orderRepository.countByProduct_Id(11L)).thenReturn(7L);

        long count = orderService.countByProduct(11L);

        assertThat(count).isEqualTo(7L);
        verify(orderRepository).countByProduct_Id(11L);
    }

    @Test
    void get_should_throw_when_missing() {
        when(orderRepository.findById(123L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> orderService.get(123L)).isInstanceOf(ResponseStatusException.class);
    }

    @Test
    void get_should_map_when_present() {
        Order order = Order.builder().id(123L).product(product).quantity(1).customerName("A").build();
        when(orderRepository.findById(123L)).thenReturn(Optional.of(order));

        OrderResponse mapped = new OrderResponse();
        when(orderMapper.toResponse(order)).thenReturn(mapped);

        OrderResponse resp = orderService.get(123L);

        assertThat(resp).isSameAs(mapped);
        verify(orderRepository).findById(123L);
        verify(orderMapper).toResponse(order);
    }
}
