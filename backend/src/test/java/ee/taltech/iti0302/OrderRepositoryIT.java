package ee.taltech.iti0302;

import ee.taltech.iti0302.entity.Order;
import ee.taltech.iti0302.entity.Product;
import ee.taltech.iti0302.entity.User;
import ee.taltech.iti0302.repository.OrderRepository;
import ee.taltech.iti0302.repository.ProductRepository;
import ee.taltech.iti0302.repository.UserRepository;
import ee.taltech.iti0302.testsupport.AbstractPostgresIntegrationTest;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.env.Environment;
import org.springframework.test.context.ActiveProfiles;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@ActiveProfiles("testcontainers")
public class OrderRepositoryIT extends AbstractPostgresIntegrationTest {

    @Autowired ProductRepository productRepository;
    @Autowired UserRepository userRepository;
    @Autowired OrderRepository orderRepository;
    @Autowired Environment env;

    @Test
    void save_and_find_order_should_work() {
        String url = env.getProperty("spring.datasource.url");
        System.out.println("TEST DB URL = " + url);
        assertThat(url).isNotNull();
        assertThat(url).contains("jdbc:postgresql://localhost:");
        assertThat(url).doesNotContain(":5434");
        // optional: kui su päris DB nimi on teada, keela see ka:
        assertThat(url).doesNotContain("taltech_marketplace"); // näide


        User user = new User("First", "Last", "u@taltech.ee", "p");
        user = userRepository.save(user);

        Product product = new Product("P", "desc", new BigDecimal("1.23"), null, user);
        product = productRepository.save(product);

        Order order = Order.builder()
                .product(product)
                .quantity(1)
                .customerName("Buyer")
                .build();

        order = orderRepository.save(order);

        var found = orderRepository.findById(order.getId());
        assertThat(found).isPresent();
        assertThat(orderRepository.countByProduct_Id(product.getId())).isEqualTo(1L);
    }
}
