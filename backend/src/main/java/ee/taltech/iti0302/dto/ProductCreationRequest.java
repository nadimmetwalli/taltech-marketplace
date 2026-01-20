package ee.taltech.iti0302.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

// data osa ei saa testida normilt, peaasi et meetodid testitud on
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductCreationRequest {
    private String name;
    private String description;
    private BigDecimal price; // Exact decimal representation
    private String imageUrl;
    private String condition;
    private String handoverOption;
    private Long userId; 
}