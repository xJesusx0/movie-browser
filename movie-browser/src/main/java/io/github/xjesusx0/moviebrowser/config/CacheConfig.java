package io.github.xjesusx0.moviebrowser.config;

import org.springframework.cache.CacheManager;
import org.springframework.cache.concurrent.ConcurrentMapCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

import java.util.HashMap;
import java.util.Map;

@Configuration
public class CacheConfig {

    @Bean
    @Primary
    public CacheManager cacheManager() {
        return new ConcurrentMapCacheManager(
                "movies",
                "movies:popular",
                "movies:top-rated",
                "movies:genre",
                "series",
                "series:seasons",
                "series:episodes",
                "series:popular",
                "series:top-rated",
                "search"
        );
    }

    @Bean
    public CacheManager shortTtlCacheManager() {
        return new ConcurrentMapCacheManager(
                "movies:trending",
                "series:trending"
        );
    }
}
