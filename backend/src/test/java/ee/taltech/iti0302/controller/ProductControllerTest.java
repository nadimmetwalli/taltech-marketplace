package ee.taltech.iti0302.controller;

import ee.taltech.iti0302.dto.*;
import ee.taltech.iti0302.service.OrderService;
import ee.taltech.iti0302.service.ProductService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;

import java.math.BigDecimal;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductControllerTest {

    @Mock
    ProductService productService;

    @Mock
    OrderService orderService;

    @InjectMocks
    ProductController controller;

    private ProductCreationRequest createReq;
    private ProductCreationResponse createResp;
    private ProductUpdateRequest updateReq;
    private ProductUpdateResponse updateResp;

    @BeforeEach
    void setup() {
        createReq = new ProductCreationRequest(
                "N", "D", new BigDecimal("10.00"),
                "img", "NEW", "MEET", 1L
        );

        createResp = new ProductCreationResponse();
        createResp.setId(123L);
        createResp.setName("N");

        updateReq = new ProductUpdateRequest("N2", "D2", new BigDecimal("11.00"));

        updateResp = new ProductUpdateResponse();
        updateResp.setId(123L);
        updateResp.setName("N2");
    }

    @Test
    void ordersCount_should_delegate_to_orderService() {
        when(orderService.countByProduct(5L)).thenReturn(7L);

        long count = controller.ordersCount(5L);

        assertThat(count).isEqualTo(7L);
        verify(orderService).countByProduct(5L);
    }

    @Test
    void quickOrder_should_return_201_and_location() {
        OrderResponse orderResp = new OrderResponse();
        orderResp.setId(99L);
        when(orderService.createQuick(10L)).thenReturn(orderResp);

        var resp = controller.quickOrder(10L);

        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.CREATED);
        assertThat(resp.getHeaders().getLocation()).isNotNull();
        assertThat(resp.getHeaders().getLocation().toString()).isEqualTo("/orders/99");
        assertThat(resp.getBody()).isSameAs(orderResp);
        verify(orderService).createQuick(10L);
    }

    @Test
    void createProduct_should_return_201_when_ok() {
        when(productService.createProduct(createReq)).thenReturn(createResp);

        var resp = controller.createProduct(createReq);

        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.CREATED);
        assertThat(resp.getBody()).isSameAs(createResp);
        verify(productService).createProduct(createReq);
    }

    @Test
    void createProduct_should_return_400_when_service_throws() {
        when(productService.createProduct(createReq)).thenThrow(new IllegalArgumentException("nope"));

        var resp = controller.createProduct(createReq);

        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
        assertThat(resp.getBody()).isNull();
        verify(productService).createProduct(createReq);
    }

    @Test
    void getAllProducts_should_call_getAllProducts_when_no_filters() {
        List<ProductCreationResponse> list = List.of(createResp);
        when(productService.getAllProducts()).thenReturn(list);

        var resp = controller.getAllProducts(null, null, null, null);

        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(resp.getBody()).isEqualTo(list);
        verify(productService).getAllProducts();
        verify(productService, never()).searchProducts(any(), any(), any(), any());
    }

    @Test
    void getAllProducts_should_call_searchProducts_when_any_filter_present() {
        List<ProductCreationResponse> list = List.of(createResp);
        when(productService.searchProducts("q", "cat", new BigDecimal("1"), new BigDecimal("9"))).thenReturn(list);

        var resp = controller.getAllProducts("q", "cat", new BigDecimal("1"), new BigDecimal("9"));

        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(resp.getBody()).isEqualTo(list);
        verify(productService).searchProducts("q", "cat", new BigDecimal("1"), new BigDecimal("9"));
        verify(productService, never()).getAllProducts();
    }

    @Test
    void deleteProduct_should_return_204_when_ok() {
        doNothing().when(productService).deleteProduct(7L);

        var resp = controller.deleteProduct(7L);

        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.NO_CONTENT);
        verify(productService).deleteProduct(7L);
    }

    @Test
    void deleteProduct_should_return_404_when_not_found() {
        doThrow(new IllegalArgumentException("not found")).when(productService).deleteProduct(7L);

        var resp = controller.deleteProduct(7L);

        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
        verify(productService).deleteProduct(7L);
    }

    @Test
    void getProductById_should_return_200_when_ok() {
        when(productService.getProductById(123L)).thenReturn(createResp);

        var resp = controller.getProductById(123L);

        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(resp.getBody()).isSameAs(createResp);
        verify(productService).getProductById(123L);
    }

    @Test
    void getProductById_should_return_404_when_missing() {
        when(productService.getProductById(123L)).thenThrow(new IllegalArgumentException("missing"));

        var resp = controller.getProductById(123L);

        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
        assertThat(resp.getBody()).isNull();
        verify(productService).getProductById(123L);
    }

    @Test
    void getProductsByUser_should_return_list() {
        List<ProductCreationResponse> list = List.of(createResp);
        when(productService.getProductsByUserId(5L)).thenReturn(list);

        var resp = controller.getProductsByUser(5L);

        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(resp.getBody()).isEqualTo(list);
        verify(productService).getProductsByUserId(5L);
    }

    @Test
    void updateProduct_should_return_200_when_ok() {
        when(productService.updateProduct(123L, updateReq)).thenReturn(updateResp);

        var resp = controller.updateProduct(123L, updateReq);

        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(resp.getBody()).isSameAs(updateResp);
        verify(productService).updateProduct(123L, updateReq);
    }

    @Test
    void updateProduct_should_return_404_when_missing() {
        when(productService.updateProduct(123L, updateReq)).thenThrow(new IllegalArgumentException("missing"));

        var resp = controller.updateProduct(123L, updateReq);

        assertThat(resp.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
        assertThat(resp.getBody()).isNull();
        verify(productService).updateProduct(123L, updateReq);
    }
}
