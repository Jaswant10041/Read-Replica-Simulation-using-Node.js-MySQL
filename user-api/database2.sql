CREATE DATABASE IF NOT EXISTS user_db;
use user_db;
create table if not exists users(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200),
    email VARCHAR(60),
    location VARCHAR(60),
    age int
);