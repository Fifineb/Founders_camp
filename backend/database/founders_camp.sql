-----------CREATE DATABASE IF NOT EXISTS founders_camp;
USE founders_camp;

CREATE TABLE participants (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone VARCHAR(20),
    institution VARCHAR(150) NOT NULL,
    level VARCHAR(50),
    can_code VARCHAR(50),
    team VARCHAR(50),
    consent BOOLEAN NOT NULL,
    registration_date DATETIME NOT NULL
);

CREATE TABLE participant_themes (
    participant_id BIGINT NOT NULL,
    theme VARCHAR(100) NOT NULL,
    FOREIGN KEY (participant_id) REFERENCES participants(id) ON DELETE CASCADE
);


/*
USE founders_camp; // pour se connecter à la table
SHOW TABLES; //afficher les tables déjà créer
DESCRIBE participants; // la table paricipant les infos
SELECT * FROM participants; // voir les personnes inscrites
SELECT COUNT(*) AS total_participants FROM participants;
USE founders_camp;
SHOW TABLES;
DESCRIBE participants;
SELECT * FROM participants;
SELECT COUNT(*) AS total_participants FROM participants;

SELECT institution, COUNT(*) AS total
FROM participants
GROUP BY institution
ORDER BY total DESC;
*/