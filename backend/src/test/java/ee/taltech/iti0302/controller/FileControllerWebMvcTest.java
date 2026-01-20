package ee.taltech.iti0302.controller;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.mock.web.MockMultipartFile;

import java.nio.file.Files;
import java.nio.file.Path;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(FileController.class)
@AutoConfigureMockMvc(addFilters = false)
class FileControllerWebMvcTest {

    @Autowired
    MockMvc mockMvc;

    @TempDir
    static Path tempDir;

    @DynamicPropertySource
    static void props(DynamicPropertyRegistry registry) {
        // pane upload-dir konkreetseks testikaustaks
        registry.add("app.upload-dir", () -> tempDir.resolve("uploads").toString());
    }

    @Test
    void upload_should_return_400_when_file_is_empty() throws Exception {
        MockMultipartFile empty = new MockMultipartFile(
                "file",
                "empty.jpg",
                MediaType.IMAGE_JPEG_VALUE,
                new byte[0]
        );

        mockMvc.perform(multipart("/api/files/upload").file(empty))
                .andExpect(status().isBadRequest());
    }

    @Test
    void upload_should_save_file_and_return_fileUrl() throws Exception {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "pic.png",
                MediaType.IMAGE_PNG_VALUE,
                "hello".getBytes()
        );

        mockMvc.perform(multipart("/api/files/upload").file(file))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.fileUrl")
                        .value(org.hamcrest.Matchers.startsWith("/uploads/images/")));

        Path uploadRoot = tempDir.resolve("uploads");
        assertThat(Files.exists(uploadRoot)).isTrue();

        try (var stream = Files.walk(uploadRoot)) {
            long count = stream.filter(Files::isRegularFile).count();
            assertThat(count).isGreaterThanOrEqualTo(1);
        }
    }
}
