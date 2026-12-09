-- Run this in MySQL Workbench, or use "npm run db:init" instead.
CREATE DATABASE IF NOT EXISTS student_db;
USE student_db;

CREATE TABLE IF NOT EXISTS students (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name        VARCHAR(100) NOT NULL,
  reg_no      VARCHAR(15)  NOT NULL,
  email       VARCHAR(120) NOT NULL,
  phone       CHAR(10)     NOT NULL,
  department  VARCHAR(60)  NOT NULL,
  year        VARCHAR(10)  NOT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_reg_no (reg_no),
  UNIQUE KEY uq_email (email)
);
