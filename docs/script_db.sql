-- Database PAYDB
DROP DATABASE IF EXISTS paydb;
CREATE DATABASE paydb;
USE paydb;

-- costumers
DROP TABLE IF EXISTS costumers;
CREATE TABLE costumers (
  id_costumer int NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name_costumer varchar(100) NOT NULL,
  dni varchar(50) NOT NULL UNIQUE,
  adress varchar(100) DEFAULT NULL,
  phone varchar(30) not null,
  email varchar (100) not null,
  created_at timestamp default current_timestamp,
  updated_at timestamp default current_timestamp on update current_timestamp
) ;

-- invoices
DROP TABLE IF EXISTS invoices;
CREATE TABLE invoices (
  invoice varchar(50) NOT NULL  PRIMARY KEY,
  id_costumer int NOT NULL,
  period_billing varchar (8) DEFAULT NULL,
  invoiced_amount decimal (12,2) DEFAULT 0,
  amount_paid decimal (12,2) DEFAULT 0, 
  FOREIGN KEY (id_costumer) REFERENCES costumers (id_costumer),
  created_at timestamp default current_timestamp,
  updated_at timestamp default current_timestamp on update current_timestamp
);

-- transactions
DROP TABLE IF EXISTS transactions;
CREATE TABLE transactions (
  id_transaction varchar (80) NOT NULL PRIMARY KEY,
  date_time datetime NOT NULL,
  transaction_amount decimal (12,2) NOT NULL,
  state  enum('pendiente','fallida','completada') DEFAULT NULL,
  transaction_type varchar (50) NOT NULL,
  platform varchar (100) NOT NULL,
  invoice varchar (30) NOT NULL,
  created_at timestamp default current_timestamp,
  updated_at timestamp default current_timestamp on update current_timestamp,
  FOREIGN KEY (invoice) REFERENCES invoices (invoice)
);

   

select * From costumers;
select * From invoices;
select * From transactions