CREATE TABLE Orders (
    id INT AUTO_INCREMENT PRIMARY KEY,

    mother_id INT,

    program_id INT,

    room_id INT,

    start_date DATE,

    end_date DATE,

    babies_count INT,

    extra_days INT DEFAULT 0,

    notes TEXT,

    total_price DECIMAL(10,2),

    status ENUM(
        'pending',
        'approved',
        'active',
        'rejected',
        'cancelled'
    ) DEFAULT 'pending',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (mother_id)
        REFERENCES Mothers(id),

    FOREIGN KEY (program_id)
        REFERENCES Programs(id),

    FOREIGN KEY (room_id)
        REFERENCES Rooms(id)
);