
package com.founderscamp.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            // Configuration temporaire pour l'API
            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth

                // Autoriser les requêtes CORS préliminaires
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // Inscription publique
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/registrations"
                ).permitAll()

                // Routes réservées aux administrateurs
                .requestMatchers("/api/admin/**").hasRole("ADMIN")

                // Refuser les autres routes non déclarées
                .anyRequest().denyAll()
            );

        return http.build();
    }
}
