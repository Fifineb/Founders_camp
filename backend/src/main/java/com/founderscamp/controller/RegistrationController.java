
package com.founderscamp.controller;

import com.founderscamp.dto.RegistrationRequest;
import com.founderscamp.service.RegistrationService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class RegistrationController {

    private final RegistrationService service;

    // Injection par constructeur
    public RegistrationController(RegistrationService service) {
        this.service = service;
    }

    @PostMapping("/registrations")
    public ResponseEntity<?> register(
            @RequestBody RegistrationRequest request) {

        try {
            service.register(request);

            return ResponseEntity.ok(
                Map.of("message", "Inscription réussie")
            );

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest().body(
                Map.of("message", e.getMessage())
            );

        } catch (Exception e) {

            e.printStackTrace();

            return ResponseEntity.internalServerError().body(
                Map.of("message", "Erreur serveur")
            );
        }
    }
}
