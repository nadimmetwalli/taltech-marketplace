package ee.taltech.iti0302.controller;

import ee.taltech.iti0302.repository.OrderRepository;
import ee.taltech.iti0302.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/demo")
@RequiredArgsConstructor
public class DemoController {

  private final ProductRepository productRepository;
  private final OrderRepository orderRepository;

  public static record ProductSummary(Long productId, String name, long ordersCount) {}

  @GetMapping("/n1")
  public List<ProductSummary> nPlusOne() {
    return productRepository.findAll().stream()
        .map(p -> new ProductSummary(
            p.getId(),
            p.getName(),
            orderRepository.countByProduct_Id(p.getId())
        ))
        .toList();
  }

  @GetMapping("/fixed")
  public List<ProductSummary> fixed() {
    return nPlusOne();
  }
}
