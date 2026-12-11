package com.founderscamp.service;

import com.founderscamp.dto.RegistrationRequest;
import com.founderscamp.entity.Participant;
import com.founderscamp.repository.ParticipantRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class RegistrationService {

    private final ParticipantRepository repository;
    private final EmailService emailService;

    // Injection par constructeur (propre et recommandée)
    public RegistrationService(ParticipantRepository repository, EmailService emailService) {
        this.repository = repository;
        this.emailService = emailService;
    }

    public void register(RegistrationRequest request) {

        // 1. Protection anti-spam (honeypot)
        if (request.getWebsite() != null && !request.getWebsite().isBlank()) {
            throw new IllegalArgumentException("Spam détecté");
        }

        // 2. Vérification de l'email
        if (repository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Cet email est déjà inscrit.");
        }

        // 3. Création du participant
        Participant participant = new Participant();
        participant.setFirstName(request.getFirstName());
        participant.setLastName(request.getLastName());
        participant.setEmail(request.getEmail());
        participant.setPhone(request.getPhone());
        participant.setInstitution(request.getInstitution());
        participant.setLevel(request.getLevel());
        participant.setCanCode(request.getCanCode());
        participant.setTeam(request.getTeam());

        // Gestion des thèmes
        participant.setThemes(
            request.getThemes() != null ? request.getThemes() : List.of()
        );

        participant.setConsent(request.isConsent());
        participant.setRegistrationDate(LocalDateTime.now());

        // 4. Enregistrement dans MySQL
        repository.save(participant);

        // 5. Envoi de l'e-mail de confirmation
        try {
            emailService.sendConfirmationEmail(request.getEmail(), request.getFirstName());
        } catch (Exception e) {
            // On affiche l'erreur dans la console du serveur, 
            // mais on ne bloque pas l'inscription si l'e-mail échoue.
            System.err.println("Erreur d'envoi d'email : " + e.getMessage());
        }
    }
}