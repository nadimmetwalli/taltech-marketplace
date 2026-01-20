package ee.taltech.iti0302.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import ee.taltech.iti0302.dto.OrderCreateRequest;
import ee.taltech.iti0302.dto.OrderResponse;
import ee.taltech.iti0302.service.OrderService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(OrderController.class)
@WithMockUser // <-- teeb kõik requestid “sisselogituks”
class OrderControllerTest {

    @Autowired MockMvc mockMvc;
    @Autowired ObjectMapper objectMapper;

    @MockBean OrderService orderService;

    private static OrderResponse resp(long id) {
        OrderResponse r = new OrderResponse();
        r.setId(id);
        r.setProductId(10L);
        r.setProductName("P");
        r.setQuantity(2);
        r.setLineTotal(new BigDecimal("7.00"));
        r.setCreatedAt(Instant.parse("2020-01-01T00:00:00Z"));
        return r;
    }

    @Test
    void create_should_return_201_and_location() throws Exception {
        when(orderService.create(any())).thenReturn(resp(123L));

        OrderCreateRequest req = new OrderCreateRequest();
        req.setProductId(10L);
        req.setQuantity(2);
        req.setCustomerName("Buyer");

        mockMvc.perform(post("/api/orders")
                        .with(csrf()) // <-- vajalik POST/DELETE jaoks
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(header().string("Location", "/orders/123"))
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.id").value(123))
                .andExpect(jsonPath("$.productId").value(10))
                .andExpect(jsonPath("$.quantity").value(2));
    }

    @Test
    void list_should_return_200_and_array() throws Exception {
        when(orderService.list()).thenReturn(List.of(resp(1L), resp(2L)));

        mockMvc.perform(get("/api/orders"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[1].id").value(2));
    }

    @Test
    void get_should_return_200_and_body() throws Exception {
        when(orderService.get(99L)).thenReturn(resp(99L));

        mockMvc.perform(get("/api/orders/99"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.id").value(99));
    }

    @Test
    void delete_should_return_204() throws Exception {
        doNothing().when(orderService).delete(5L);

        mockMvc.perform(delete("/api/orders/5")
                        .with(csrf())) // <-- vajalik
                .andExpect(status().isNoContent());
    }
}
