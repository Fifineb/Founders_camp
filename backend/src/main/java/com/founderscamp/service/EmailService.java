package com.founderscamp.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private JavaMailSender mailSender;

    public void sendConfirmationEmail(String toEmail, String firstName) {
        SimpleMailMessage message = new SimpleMailMessage();
        
        // L'adresse d'envoi (doit correspondre au compte configuré)
        message.setFrom("adresse-du-club@gmail.com"); 
        message.setTo(toEmail);
        message.setSubject("Confirmation d'inscription - Founders Camp");
        
        String texte = "Bonjour " + firstName + ",\n\n" +
                "Nous confirmons ton inscription à Founders Camp organisé par le Club Projet Initiative.\n" +
                "Nous avons hâte de te voir !\n\n" +
                "L'équipe Founders Camp";
                
        message.setText(texte);

        mailSender.send(message);
        System.out.println("E-mail envoyé avec succès à " + toEmail);
    }
} 