CREATE TABLE Mother_Treatments (
    id INT AUTO_INCREMENT PRIMARY KEY,

    mother_id INT NOT NULL,

    order_id INT NOT NULL,

    treatment_id INT NOT NULL,

    scheduled_time DATETIME,

    status ENUM('pending','done')
        DEFAULT 'pending',

    nurse_id INT,

    FOREIGN KEY (mother_id)
        REFERENCES Mothers(id),

    FOREIGN KEY (order_id)
        REFERENCES Orders(id)
        ON DELETE CASCADE,

    FOREIGN KEY (treatment_id)
        REFERENCES Treatments(id),

    FOREIGN KEY (nurse_id)
        REFERENCES Users(id)
);