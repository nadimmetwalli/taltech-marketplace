package ee.taltech.iti0302.controller;

import ee.taltech.iti0302.entity.Product;
import ee.taltech.iti0302.repository.OrderRepository;
import ee.taltech.iti0302.repository.ProductRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DemoControllerTest {

    @Test
    void nPlusOne_should_return_summaries_and_call_count_for_each_product() {
        ProductRepository productRepository = mock(ProductRepository.class);
        OrderRepository orderRepository = mock(OrderRepository.class);

        Product p1 = new Product();
        p1.setId(1L);
        p1.setName("A");

        Product p2 = new Product();
        p2.setId(2L);
        p2.setName("B");

        when(productRepository.findAll()).thenReturn(List.of(p1, p2));
        when(orderRepository.countByProduct_Id(1L)).thenReturn(3L);
        when(orderRepository.countByProduct_Id(2L)).thenReturn(0L);

        DemoController controller = new DemoController(productRepository, orderRepository);

        List<DemoController.ProductSummary> result = controller.nPlusOne();

        assertThat(result).containsExactly(
                new DemoController.ProductSummary(1L, "A", 3L),
                new DemoController.ProductSummary(2L, "B", 0L)
        );

        verify(productRepository, times(1)).findAll();
        verify(orderRepository, times(1)).countByProduct_Id(1L);
        verify(orderRepository, times(1)).countByProduct_Id(2L);
        verifyNoMoreInteractions(orderRepository);
    }

    @Test
    void fixed_should_be_covered_and_return_same_as_nPlusOne() {
        ProductRepository productRepository = mock(ProductRepository.class);
        OrderRepository orderRepository = mock(OrderRepository.class);

        Product p1 = new Product();
        p1.setId(10L);
        p1.setName("X");

        when(productRepository.findAll()).thenReturn(List.of(p1));
        when(orderRepository.countByProduct_Id(10L)).thenReturn(7L);

        DemoController controller = new DemoController(productRepository, orderRepository);

        List<DemoController.ProductSummary> result = controller.fixed();

        assertThat(result).containsExactly(
                new DemoController.ProductSummary(10L, "X", 7L)
        );

        verify(productRepository, times(1)).findAll();
        verify(orderRepository, times(1)).countByProduct_Id(10L);
        verifyNoMoreInteractions(orderRepository);
    }
}
