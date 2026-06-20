CREATE TABLE Rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,

    room_number VARCHAR(10) NOT NULL,

    type ENUM(
        'single',
        'double',
        'suite'
    ),

    status ENUM(
        'available',
        'occupied',
        'cleaning',
        'maintenance'
    ) DEFAULT 'available',

    program_id INT,

    FOREIGN KEY (program_id)
        REFERENCES Programs(id)
);