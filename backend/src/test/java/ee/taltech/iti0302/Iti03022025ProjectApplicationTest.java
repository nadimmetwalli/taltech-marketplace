package ee.taltech.iti0302;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThatCode;

class Iti03022025ProjectApplicationTest {

    @Test
    void main_should_invoke_springapplication_run_and_exit() {
        assertThatCode(() -> Iti03022025ProjectApplication.main(new String[] {
                "--spring.main.web-application-type=none",
                "--spring.main.lazy-initialization=true",
                "--spring.main.banner-mode=off",
                "--logging.level.root=off",
                "--spring.jmx.enabled=false",
                "--spring.autoconfigure.exclude="
                        + "org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration,"
                        + "org.springframework.boot.autoconfigure.orm.jpa.HibernateJpaAutoConfiguration,"
                        + "org.springframework.boot.autoconfigure.liquibase.LiquibaseAutoConfiguration"
        })).doesNotThrowAnyException();
    }
}
