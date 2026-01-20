package ee.taltech.iti0302.dto.category;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

class CategoryRequestTest {

    private static ValidatorFactory factory;
    private static Validator validator;

    @BeforeAll
    static void setupValidator() {
        factory = Validation.buildDefaultValidatorFactory();
        validator = factory.getValidator();
    }

    @AfterAll
    static void tearDownValidator() {
        if (factory != null) {
            factory.close();
        }
    }

    @Test
    void lombok_noArgsConstructor_setters_getters_toString_equals_hashCode_should_work() {
        CategoryRequest a = new CategoryRequest(); // @NoArgsConstructor
        a.setCategoryName("Electronics");
        a.setDescription("Phones and gadgets");

        CategoryRequest b = new CategoryRequest(); // same values => equals true
        b.setCategoryName("Electronics");
        b.setDescription("Phones and gadgets");

        CategoryRequest c = new CategoryRequest(); // different => equals false
        c.setCategoryName("Furniture");
        c.setDescription("Chairs");

        assertThat(a.getCategoryName()).isEqualTo("Electronics");
        assertThat(a.getDescription()).isEqualTo("Phones and gadgets");

        assertThat(a).isEqualTo(b);
        assertThat(a).isNotEqualTo(c);
        assertThat(a.equals("not a dto")).isFalse();
        assertThat(a.equals(a)).isTrue();

        assertThat(a.hashCode()).isEqualTo(b.hashCode());
        assertThat(a.toString()).contains("Electronics");
    }

    @Test
    void lombok_allArgsConstructor_should_set_all_fields() {
        CategoryRequest r = new CategoryRequest("Sports", "Balls and gear"); // @AllArgsConstructor
        assertThat(r.getCategoryName()).isEqualTo("Sports");
        assertThat(r.getDescription()).isEqualTo("Balls and gear");
    }

    @Test
    void builder_should_build_object_and_support_toBuilder_like_patterns() {
        CategoryRequest r = CategoryRequest.builder() // @Builder
                .categoryName("Books")
                .description("Reading")
                .build();

        assertThat(r.getCategoryName()).isEqualTo("Books");
        assertThat(r.getDescription()).isEqualTo("Reading");
        assertThat(r.toString()).contains("Books");
    }

    @Test
    void validation_should_fail_when_categoryName_blank() {
        CategoryRequest r = CategoryRequest.builder()
                .categoryName("   ")
                .description("ok")
                .build();

        Set<?> violations = validator.validate(r);
        assertThat(violations).isNotEmpty();

        // kontrollime, et rikkumine tuleb categoryName väljast
        assertThat(violations.toString()).contains("categoryName");
    }

    @Test
    void validation_should_fail_when_categoryName_too_long() {
        String tooLong = "a".repeat(256);

        CategoryRequest r = new CategoryRequest(tooLong, "ok");
        Set<?> violations = validator.validate(r);

        assertThat(violations).isNotEmpty();
        assertThat(violations.toString()).contains("categoryName");
    }

    @Test
    void validation_should_fail_when_description_too_long() {
        String tooLongDesc = "d".repeat(256);

        CategoryRequest r = new CategoryRequest("Valid", tooLongDesc);
        Set<?> violations = validator.validate(r);

        assertThat(violations).isNotEmpty();
        assertThat(violations.toString()).contains("description");
    }

    @Test
    void validation_should_pass_for_valid_request() {
        CategoryRequest r = new CategoryRequest("Valid", "Also valid");
        Set<?> violations = validator.validate(r);

        assertThat(violations).isEmpty();
    }

    @Test
    void data_equals_hashCode_should_handle_nulls() {
        CategoryRequest a = new CategoryRequest(null, null);
        CategoryRequest b = new CategoryRequest(null, null);

        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());
    }
}
