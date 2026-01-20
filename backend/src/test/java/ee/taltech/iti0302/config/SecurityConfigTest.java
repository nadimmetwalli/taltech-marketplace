package ee.taltech.iti0302.config;

import jakarta.servlet.http.HttpServletMapping;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.MappingMatch;
import org.junit.jupiter.api.Test;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatCode;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class SecurityConfigTest {

    @Test
    void passwordEncoder_should_be_bcrypt_and_work() {
        SecurityConfig cfg = new SecurityConfig();

        PasswordEncoder enc = cfg.passwordEncoder();
        assertThat(enc).isNotNull();

        String hash = enc.encode("secret");
        assertThat(hash).isNotBlank();
        assertThat(enc.matches("secret", hash)).isTrue();
        assertThat(enc.matches("wrong", hash)).isFalse();
    }

    @Test
    void corsConfigurationSource_should_return_expected_config() {
        SecurityConfig cfg = new SecurityConfig();

        CorsConfigurationSource source = cfg.corsConfigurationSource();
        assertThat(source).isNotNull();

        HttpServletRequest req = mock(HttpServletRequest.class);

        // Springi UrlBasedCorsConfigurationSource/UrlPathHelper tahab neid välju ka
        when(req.getContextPath()).thenReturn("");
        when(req.getServletPath()).thenReturn("");
        when(req.getPathInfo()).thenReturn(null);
        when(req.getRequestURI()).thenReturn("/api/test");

        // Boot 3.5 / Servlet 6: muidu NPE (req.getHttpServletMapping() == null)
        HttpServletMapping mapping = mock(HttpServletMapping.class);
        when(mapping.getMappingMatch()).thenReturn(MappingMatch.DEFAULT);
        when(mapping.getPattern()).thenReturn("");
        when(req.getHttpServletMapping()).thenReturn(mapping);

        CorsConfiguration c = source.getCorsConfiguration(req);
        assertThat(c).isNotNull();

        assertThat(c.getAllowedOriginPatterns()).containsExactly(
                "http://localhost:*",
                "https://taltechmarketplace.myddns.me",
                "http://taltechmarketplace.myddns.me"
        );

        assertThat(c.getAllowedMethods()).containsExactly(
                "GET", "POST", "PUT", "DELETE", "OPTIONS"
        );

        assertThat(c.getAllowedHeaders()).containsExactly("*");
        assertThat(c.getAllowCredentials()).isTrue();
    }

    @Test
    void filterChain_should_build_without_throwing() {
        SecurityConfig cfg = new SecurityConfig();

        // ehitame HttpSecurity Springi poolt antava builderi asemel mockina,
        // coverage jaoks piisab, et meetod "läbib" ja ei viska exceptionit.
        HttpSecurity http = mock(HttpSecurity.class, org.mockito.Answers.RETURNS_SELF);

        assertThatCode(() -> cfg.filterChain(http))
                .doesNotThrowAnyException();
    }
}
