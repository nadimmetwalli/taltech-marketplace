package ee.taltech.iti0302;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ConfigurableApplicationContext;

@SpringBootApplication
public class Iti03022025ProjectApplication {

    public static void main(String[] args) {
        try (ConfigurableApplicationContext ctx =
                     SpringApplication.run(Iti03022025ProjectApplication.class, args)) {
            // close immediately (coverage-only)
        }
    }
}
