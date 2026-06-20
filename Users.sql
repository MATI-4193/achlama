CREATE TABLE Users (
    id INT AUTO_INCREMENT PRIMARY KEY,

    full_name VARCHAR(100) NOT NULL,

    id_number VARCHAR(20) UNIQUE,

    email VARCHAR(100) UNIQUE NOT NULL,

    role ENUM('admin','nurse','mother') NOT NULL DEFAULT 'mother',

    phone VARCHAR(20),

    is_active BOOLEAN DEFAULT TRUE,

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);