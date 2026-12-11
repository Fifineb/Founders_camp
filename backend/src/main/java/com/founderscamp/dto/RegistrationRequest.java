package com.founderscamp.dto;

import java.util.List;

public class RegistrationRequest {
    private String lastName;
    private String firstName;
    private String email;
    private String phone;
    private String institution;
    private String level;
    private String canCode;
    private String team;
    private List<String> themes;
    private boolean consent;
    private String website; // Honeypot anti-spam

    // Getters et Setters
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getInstitution() { return institution; }
    public void setInstitution(String institution) { this.institution = institution; }
    public String getLevel() { return level; }
    public void setLevel(String level) { this.level = level; }
    public String getCanCode() { return canCode; }
    public void setCanCode(String canCode) { this.canCode = canCode; }
    public String getTeam() { return team; }
    public void setTeam(String team) { this.team = team; }
    public List<String> getThemes() { return themes; }
    public void setThemes(List<String> themes) { this.themes = themes; }
    public boolean isConsent() { return consent; }
    public void setConsent(boolean consent) { this.consent = consent; }
    public String getWebsite() { return website; }
    public void setWebsite(String website) { this.website = website; }
}