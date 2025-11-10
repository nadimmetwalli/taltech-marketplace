package ee.taltech.iti0302.service;

import ee.taltech.iti0302.dto.OrderCreateRequest;
import ee.taltech.iti0302.dto.OrderResponse;
import ee.taltech.iti0302.entity.Order;
import ee.taltech.iti0302.mapper.OrderMapper;
import ee.taltech.iti0302.repository.OrderRepository;
import ee.taltech.iti0302.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

import static org.springframework.http.HttpStatus.NOT_FOUND;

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

    // --- QUICK ORDER (lih nupp producti all et lebo vajutada oleks) ---
    @Transactional
    public OrderResponse createQuick(Long productId) {
        return createInternal(productId, 1, "Ostleja");
    }

    // --- tavaline create DTO-ga ---
    @Transactional
    public OrderResponse create(OrderCreateRequest req) {
        return createInternal(req.getProductId(), req.getQuantity(), req.getCustomerName());
    }

    // --- Ühine sisemine loogika ---
    private OrderResponse createInternal(Long productId, Integer quantity, String customerName) {
        var product = productRepository.findById(productId)
                .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "Product not found: " + productId));

        var order = Order.builder()
                .product(product)
                .quantity(quantity)
                .customerName(customerName)
                .build();

        return orderMapper.toResponse(orderRepository.save(order));
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> list() {
        return orderRepository.findAll().stream()
                .map(orderMapper::toResponse)
                .toList();
    }

    @Transactional
    public void delete(Long id) {
        orderRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public long countByProduct(Long productId) {
        return orderRepository.countByProduct_Id(productId);
    }

    @Transactional(readOnly = true)
    public OrderResponse get(Long id) {
        return orderRepository.findById(id)
                .map(orderMapper::toResponse)
                .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "Order not found: " + id));
    }

}
