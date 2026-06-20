CREATE TABLE Babies (
    id INT AUTO_INCREMENT PRIMARY KEY,

    mother_id INT NOT NULL,

    order_id INT NOT NULL,

    baby_label VARCHAR(20) NOT NULL,

    birth_date DATE,

    status VARCHAR(100),

    weight DECIMAL(5,2),

    height DECIMAL(5,2),

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (mother_id)
        REFERENCES Mothers(id)
        ON DELETE CASCADE,

    FOREIGN KEY (order_id)
        REFERENCES Orders(id)
        ON DELETE CASCADE,

    UNIQUE (mother_id, baby_label)
);