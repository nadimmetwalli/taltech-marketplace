package ee.taltech.iti0302.entity;

import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;

class CategoryTest {

    @Test
    void noArgsConstructor_and_getters_setters_should_work() {
        Category c = new Category(); // @NoArgsConstructor

        LocalDateTime t = LocalDateTime.of(2026, 1, 20, 12, 0);

        c.setId(1L);
        c.setCategoryName("Electronics");
        c.setDescription("Desc");
        c.setCreatedAt(t);

        assertThat(c.getId()).isEqualTo(1L);
        assertThat(c.getCategoryName()).isEqualTo("Electronics");
        assertThat(c.getDescription()).isEqualTo("Desc");
        assertThat(c.getCreatedAt()).isEqualTo(t);

        // lihtsalt et toString() ka jooksutaks (Object.toString on ok)
        assertThat(c.toString()).isNotBlank();
    }

    @Test
    void allArgsConstructor_should_set_all_fields() {
        LocalDateTime t = LocalDateTime.of(2026, 1, 20, 10, 0);

        Category c = new Category(
                5L,
                "Books",
                "All books",
                t
        ); // @AllArgsConstructor

        assertThat(c.getId()).isEqualTo(5L);
        assertThat(c.getCategoryName()).isEqualTo("Books");
        assertThat(c.getDescription()).isEqualTo("All books");
        assertThat(c.getCreatedAt()).isEqualTo(t);
    }

    @Test
    void builder_should_build_and_getters_should_return_values() {
        LocalDateTime t = LocalDateTime.of(2026, 1, 20, 9, 0);

        Category c = Category.builder()
                .id(9L)
                .categoryName("Sports")
                .description("Sport stuff")
                .createdAt(t)
                .build();

        assertThat(c.getId()).isEqualTo(9L);
        assertThat(c.getCategoryName()).isEqualTo("Sports");
        assertThat(c.getDescription()).isEqualTo("Sport stuff");
        assertThat(c.getCreatedAt()).isEqualTo(t);
    }
}
