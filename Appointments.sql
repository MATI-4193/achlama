CREATE TABLE Appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,

    mother_id INT NOT NULL,

    order_id INT NOT NULL,

    type ENUM('photo','checkup','other') DEFAULT 'other',

    appointment_date DATETIME NOT NULL,

    status ENUM('pending','approved','canceled')
        DEFAULT 'pending',

    title VARCHAR(255),

    FOREIGN KEY (mother_id)
        REFERENCES Mothers(id),

    FOREIGN KEY (order_id)
        REFERENCES Orders(id)
        ON DELETE CASCADE
);