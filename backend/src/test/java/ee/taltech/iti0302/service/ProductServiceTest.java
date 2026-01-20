package ee.taltech.iti0302.service;

import ee.taltech.iti0302.dto.ProductCreationRequest;
import ee.taltech.iti0302.dto.ProductCreationResponse;
import ee.taltech.iti0302.dto.ProductUpdateRequest;
import ee.taltech.iti0302.dto.ProductUpdateResponse;
import ee.taltech.iti0302.entity.Product;
import ee.taltech.iti0302.entity.User;
import ee.taltech.iti0302.mapper.ProductMapper;
import ee.taltech.iti0302.repository.OrderRepository;
import ee.taltech.iti0302.repository.ProductRepository;
import ee.taltech.iti0302.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock ProductRepository productRepository;
    @Mock UserRepository userRepository;
    @Mock ProductMapper productMapper;
    @Mock OrderRepository orderRepository;

    @InjectMocks ProductService productService;

    User owner;
    Product product;

    @BeforeEach
    void setUp() {
        owner = new User();
        owner.setId(7L);

        product = new Product();
        product.setId(10L);
        product.setName("Phone");
        product.setDescription("Desc");
        product.setPrice(new BigDecimal("99.99"));
        product.setUser(owner);
    }

    @Test
    void createProduct_should_map_set_owner_save_and_return_response() {
        ProductCreationRequest req = new ProductCreationRequest();
        req.setUserId(7L);

        when(userRepository.findById(7L)).thenReturn(Optional.of(owner));

        Product mapped = new Product();
        mapped.setName("Phone");
        mapped.setPrice(new BigDecimal("99.99"));
        when(productMapper.toEntity(req)).thenReturn(mapped);

        when(productRepository.save(any(Product.class))).thenAnswer(inv -> {
            Product p = inv.getArgument(0);
            p.setId(10L);
            return p;
        });

        ProductCreationResponse resp = new ProductCreationResponse();
        when(productMapper.toResponse(any(Product.class))).thenReturn(resp);

        ProductCreationResponse result = productService.createProduct(req);

        assertThat(result).isSameAs(resp);

        ArgumentCaptor<Product> captor = ArgumentCaptor.forClass(Product.class);
        verify(productRepository).save(captor.capture());
        assertThat(captor.getValue().getUser()).isEqualTo(owner);

        verify(productMapper).toEntity(req);
        verify(productMapper).toResponse(any(Product.class));
    }

    @Test
    void createProduct_should_throw_when_user_missing() {
        ProductCreationRequest req = new ProductCreationRequest();
        req.setUserId(999L);

        when(userRepository.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> productService.createProduct(req))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("User not found");

        verify(productRepository, never()).save(any());
    }

    @Test
    void getAllProducts_should_map_all() {
        when(productRepository.findAll()).thenReturn(List.of(product));

        ProductCreationResponse resp = new ProductCreationResponse();
        when(productMapper.toResponse(product)).thenReturn(resp);

        List<ProductCreationResponse> out = productService.getAllProducts();

        assertThat(out).hasSize(1);
        assertThat(out.get(0)).isSameAs(resp);
        verify(productRepository).findAll();
    }

    @Test
    void getProductsByUserId_should_map_all() {
        when(productRepository.findByUserId(7L)).thenReturn(List.of(product));

        ProductCreationResponse resp = new ProductCreationResponse();
        when(productMapper.toResponse(product)).thenReturn(resp);

        List<ProductCreationResponse> out = productService.getProductsByUserId(7L);

        assertThat(out).hasSize(1);
        assertThat(out.get(0)).isSameAs(resp);
        verify(productRepository).findByUserId(7L);
    }

    @Test
    void deleteProduct_should_delete_when_found() {
        when(productRepository.findById(10L)).thenReturn(Optional.of(product));

        productService.deleteProduct(10L);

        verify(productRepository).delete(product);
    }

    @Test
    void deleteProduct_should_throw_when_missing() {
        when(productRepository.findById(10L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> productService.deleteProduct(10L))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Product not found with id 10");

        verify(productRepository, never()).delete(any());
    }

    @Test
    void getProductById_should_return_mapped_response() {
        when(productRepository.findById(10L)).thenReturn(Optional.of(product));

        ProductCreationResponse resp = new ProductCreationResponse();
        when(productMapper.toResponse(product)).thenReturn(resp);

        ProductCreationResponse out = productService.getProductById(10L);

        assertThat(out).isSameAs(resp);
        verify(productRepository).findById(10L);
    }

    @Test
    void getProductById_should_throw_when_missing() {
        when(productRepository.findById(10L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> productService.getProductById(10L))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Product not found with id 10");
    }

    @Test
    void updateProduct_should_update_fields_save_and_return_response() {
        when(productRepository.findById(10L)).thenReturn(Optional.of(product));
        when(productRepository.save(any(Product.class))).thenReturn(product);

        ProductUpdateRequest req = new ProductUpdateRequest();
        req.setName("NewName");
        req.setDescription("NewDesc");
        req.setPrice(new BigDecimal("5.00"));

        ProductUpdateResponse out = productService.updateProduct(10L, req);

        assertThat(out.getId()).isEqualTo(10L);
        assertThat(out.getName()).isEqualTo("NewName");
        assertThat(out.getDescription()).isEqualTo("NewDesc");
        assertThat(out.getPrice()).isEqualByComparingTo("5.00");

        // service sets 0 hardcoded
        assertThat(out.getOrdersCount()).isEqualTo(0);

        verify(productRepository).save(product);
        assertThat(product.getName()).isEqualTo("NewName");
        assertThat(product.getDescription()).isEqualTo("NewDesc");
        assertThat(product.getPrice()).isEqualByComparingTo("5.00");
    }

    @Test
    void updateProduct_should_throw_when_missing() {
        when(productRepository.findById(10L)).thenReturn(Optional.empty());

        ProductUpdateRequest req = new ProductUpdateRequest();
        req.setName("x");
        req.setDescription("y");
        req.setPrice(new BigDecimal("1.00"));

        assertThatThrownBy(() -> productService.updateProduct(10L, req))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Product not found with id 10");

        verify(productRepository, never()).save(any());
    }

    @Test
    void searchProducts_should_use_search_when_any_filter_present() {
        when(productRepository.searchProducts(eq("phone"), eq("Electronics"), isNull(), eq(new BigDecimal("200.00"))))
                .thenReturn(List.of(product));

        ProductCreationResponse resp = new ProductCreationResponse();
        when(productMapper.toResponse(product)).thenReturn(resp);

        List<ProductCreationResponse> out = productService.searchProducts(
                "phone", "Electronics", null, new BigDecimal("200.00")
        );

        assertThat(out).hasSize(1);
        assertThat(out.get(0)).isSameAs(resp);

        verify(productRepository).searchProducts(eq("phone"), eq("Electronics"), isNull(), eq(new BigDecimal("200.00")));
        verify(productRepository, never()).findAll();
    }

    @Test
    void searchProducts_should_use_findAll_when_no_filters() {
        when(productRepository.findAll()).thenReturn(List.of(product));

        ProductCreationResponse resp = new ProductCreationResponse();
        when(productMapper.toResponse(product)).thenReturn(resp);

        List<ProductCreationResponse> out = productService.searchProducts(
                null, "   ", null, null
        );

        assertThat(out).hasSize(1);
        assertThat(out.get(0)).isSameAs(resp);

        verify(productRepository).findAll();
        verify(productRepository, never()).searchProducts(anyString(), any(), any(), any());
    }
}
