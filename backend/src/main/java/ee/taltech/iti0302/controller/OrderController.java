package ee.taltech.iti0302.controller;

import ee.taltech.iti0302.dto.OrderCreateRequest;
import ee.taltech.iti0302.dto.OrderResponse;
import ee.taltech.iti0302.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService service;

    public OrderController(OrderService service) { this.service = service; }

    @PostMapping
    public ResponseEntity<OrderResponse> create(@Valid @RequestBody OrderCreateRequest req) {
        OrderResponse resp = service.create(req);
        // 201 created + location
        return ResponseEntity
                .created(URI.create("/orders/" + resp.getId()))
                .body(resp);
    }

    @GetMapping
    public List<OrderResponse> list() {
        return service.list(); // 200 o
    }

    @GetMapping("/{id}")
    public OrderResponse get(@PathVariable Long id) {
        return service.get(id); // 200 ok
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build(); // 204 no content
    }
}
