CREATE TABLE Room_Bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,

    room_id INT NOT NULL,

    start_date DATE NOT NULL,

    end_date DATE NOT NULL,

    order_id INT NOT NULL,

    FOREIGN KEY (room_id)
        REFERENCES Rooms(id),

    FOREIGN KEY (order_id)
        REFERENCES Orders(id)
        ON DELETE CASCADE
);