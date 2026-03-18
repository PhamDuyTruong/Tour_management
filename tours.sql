// Bai 1: Tao bang Tours

CREATE TABLE Tours (
    Id          INT             NOT NULL AUTO_INCREMENT,
    Name        VARCHAR(255)    NOT NULL,
    Price       DECIMAL(12, 2)  NOT NULL,
    City        VARCHAR(100)    NOT NULL,
    CreatedAt   DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (Id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SELECT Id, Name, Price, City, CreatedAt
FROM Tours
ORDER BY CreatedAt DESC
LIMIT 10;

CREATE INDEX idx_tours_city ON Tours (City);

