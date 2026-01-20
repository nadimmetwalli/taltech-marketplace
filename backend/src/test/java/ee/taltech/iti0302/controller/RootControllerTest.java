package ee.taltech.iti0302.controller;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class RootControllerTest {

    @Test
    void root_should_return_OK() {
        RootController c = new RootController();
        assertThat(c.root()).isEqualTo("OK");
    }
}
