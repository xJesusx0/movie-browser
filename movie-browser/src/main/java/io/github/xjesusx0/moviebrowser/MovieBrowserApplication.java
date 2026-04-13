package io.github.xjesusx0.moviebrowser;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class MovieBrowserApplication {

	public static void main(String[] args) {
		SpringApplication.run(MovieBrowserApplication.class, args);
	}

}
