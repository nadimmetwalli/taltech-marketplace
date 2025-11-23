package ee.taltech.iti0302.dto.category;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CategoryRequest {
    
    @NotBlank(message = "Category name is required")
    @Size(min = 1, max = 255, message = "Category name must be between 1 and 255 characters")
    private String categoryName;
    
    @Size(max = 255, message = "Description must not exceed 255 characters")
    private String description;
}
