CREATE TABLE FeedingLog (
    id INT AUTO_INCREMENT PRIMARY KEY,
    baby_id INT,
    feeding_time DATETIME NOT NULL,
    feeding_type ENUM('breastfeeding','bottle','mixed'),
    amount INT,
    notes TEXT,
    FOREIGN KEY (baby_id) REFERENCES Babies(id) ON DELETE CASCADE
);