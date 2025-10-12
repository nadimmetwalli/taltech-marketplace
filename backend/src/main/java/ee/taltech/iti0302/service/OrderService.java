package ee.taltech.iti0302.service;

import ee.taltech.iti0302.dto.OrderCreateRequest;
import ee.taltech.iti0302.dto.OrderResponse;
import ee.taltech.iti0302.entity.Order;
import ee.taltech.iti0302.mapper.OrderMapper;
import ee.taltech.iti0302.repository.OrderRepository;
import ee.taltech.iti0302.repository.ProductRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.server.ResponseStatusException;
import static org.springframework.http.HttpStatus.NOT_FOUND;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final OrderMapper orderMapper;

    public OrderService(OrderRepository orderRepository, ProductRepository productRepository, OrderMapper orderMapper) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.orderMapper = orderMapper;
    }

    @Transactional
    public OrderResponse create(OrderCreateRequest req) {
        var product = productRepository.findById(req.getProductId())
            .orElseThrow(() -> new ResponseStatusException(NOT_FOUND,
                    "Product not found: " + req.getProductId()));

        var order = Order.builder()
                .product(product)
                .quantity(req.getQuantity())
                .customerName(req.getCustomerName())
                .build();

        return orderMapper.toResponse(orderRepository.save(order));
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> list() {
        return orderRepository.findAll()
                .stream().map(orderMapper::toResponse).toList();
    }

    public void delete(Long id) {
        orderRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public OrderResponse get(Long id) {
        return orderRepository.findById(id)
            .map(orderMapper::toResponse)
            .orElseThrow(() -> new ResponseStatusException(NOT_FOUND,
                    "Order not found: " + id));
    }
}
