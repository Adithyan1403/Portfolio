-- Run this in MySQL Workbench to set up the database and table.
-- Open a new SQL tab (File > New Query Tab), paste this in, and click the lightning-bolt "Execute" button.

CREATE DATABASE IF NOT EXISTS portfolio_db;

USE portfolio_db;

CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    subject VARCHAR(255),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Once your site is running and someone submits the form, you can view
-- everyone who has contacted you by running:
-- SELECT * FROM contacts ORDER BY created_at DESC;
