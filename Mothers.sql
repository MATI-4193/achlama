CREATE TABLE Mothers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE,
    check_in_date DATE,
    check_out_date DATE,
    room_id INT,
    program_id INT,
    FOREIGN KEY (user_id) REFERENCES Users(id),
    FOREIGN KEY (room_id) REFERENCES Rooms(id),
    FOREIGN KEY (program_id) REFERENCES Programs(id)
);