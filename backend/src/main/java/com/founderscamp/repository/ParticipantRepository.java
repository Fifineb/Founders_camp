package com.founderscamp.repository;

import com.founderscamp.entity.Participant;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ParticipantRepository extends JpaRepository<Participant, Long> {
    boolean existsByEmail(String email);
}