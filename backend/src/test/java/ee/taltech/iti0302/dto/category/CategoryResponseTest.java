package ee.taltech.iti0302.dto.category;

import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;

class CategoryResponseTest {

    @Test
    void lombok_noArgsConstructor_setters_getters_toString_equals_hashCode_should_work() {
        LocalDateTime t = LocalDateTime.of(2026, 1, 20, 12, 0);

        CategoryResponse a = new CategoryResponse(); // @NoArgsConstructor
        a.setId(1L);
        a.setCategoryName("Electronics");
        a.setDescription("Phones and gadgets");
        a.setCreatedAt(t);

        CategoryResponse b = new CategoryResponse(); // same => equals true
        b.setId(1L);
        b.setCategoryName("Electronics");
        b.setDescription("Phones and gadgets");
        b.setCreatedAt(t);

        CategoryResponse c = new CategoryResponse(); // different => equals false
        c.setId(2L);
        c.setCategoryName("Furniture");
        c.setDescription("Chairs");
        c.setCreatedAt(t);

        assertThat(a.getId()).isEqualTo(1L);
        assertThat(a.getCategoryName()).isEqualTo("Electronics");
        assertThat(a.getDescription()).isEqualTo("Phones and gadgets");
        assertThat(a.getCreatedAt()).isEqualTo(t);

        // @Data: equals/hashCode/toString branches
        assertThat(a).isEqualTo(b);
        assertThat(a).isNotEqualTo(c);
        assertThat(a.equals("not a dto")).isFalse();
        assertThat(a.equals(a)).isTrue();

        assertThat(a.hashCode()).isEqualTo(b.hashCode());

        String s = a.toString();
        assertThat(s).contains("Electronics");
        assertThat(s).contains("id=1");
    }

    @Test
    void lombok_allArgsConstructor_should_set_all_fields() {
        LocalDateTime t = LocalDateTime.of(2026, 1, 20, 10, 0);

        CategoryResponse r = new CategoryResponse(
                7L,
                "Books",
                "Reading",
                t
        ); // @AllArgsConstructor

        assertThat(r.getId()).isEqualTo(7L);
        assertThat(r.getCategoryName()).isEqualTo("Books");
        assertThat(r.getDescription()).isEqualTo("Reading");
        assertThat(r.getCreatedAt()).isEqualTo(t);
    }

    @Test
    void builder_should_build_object() {
        LocalDateTime t = LocalDateTime.of(2026, 1, 20, 9, 0);

        CategoryResponse r = CategoryResponse.builder() // @Builder
                .id(3L)
                .categoryName("Sports")
                .description("Balls and gear")
                .createdAt(t)
                .build();

        assertThat(r.getId()).isEqualTo(3L);
        assertThat(r.getCategoryName()).isEqualTo("Sports");
        assertThat(r.getDescription()).isEqualTo("Balls and gear");
        assertThat(r.getCreatedAt()).isEqualTo(t);
        assertThat(r.toString()).contains("Sports");
    }

    @Test
    void equals_hashCode_should_handle_nulls() {
        CategoryResponse a = new CategoryResponse(null, null, null, null);
        CategoryResponse b = new CategoryResponse(null, null, null, null);

        assertThat(a).isEqualTo(b);
        assertThat(a.hashCode()).isEqualTo(b.hashCode());
    }
}
