CREATE DATABASE mapamadrid;

USE mapamadrid;

CREATE TABLE users(
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255),
    google_id VARCHAR(255) UNIQUE, 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE bookmarks(
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    lat VARCHAR(255) NOT NULL,
    lng VARCHAR(255) NOT NULL,
    search_query TEXT NOT NULL,
    name VARCHAR(100),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE search_history(
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    search_query TEXT NOT NULL,
    lat VARCHAR(255) NOT NULL,
    lng VARCHAR(255) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE search_log(
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT DEFAULT NULL,
    ip_address VARCHAR(45) NOT NULL, 
    zone ENUM('A', 'B1', 'B2', 'B3', 'C1', 'C2', 'E1', 'E2', 'Otros') NOT NULL DEFAULT 'Otros',
    municipality VARCHAR(255) DEFAULT NULL,
    search_date DATE NOT NULL DEFAULT CURRENT_DATE,
    UNIQUE (user_id, municipality, search_date),
    UNIQUE (ip_address, municipality, search_date),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE USER mapamadridUsu IDENTIFIED BY "";
GRANT ALL ON mapamadrid.* to mapamadridUsu;