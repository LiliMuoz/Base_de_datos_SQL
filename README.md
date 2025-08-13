
### Description
REST API for complete customer management with full CRUD operations and advanced financial reports. The system includes a Node.js backend with Express and MySQL, and a responsive web frontend with complete create, read, update and delete functionalities. Includes advanced queries for invoices, transactions and financial reports.

### Installation and Setup

#### Prerequisites
- Node.js (version 14 or higher)
- MySQL
- npm or yarn

#### Installation Steps
1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Pruebadelaprueba
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure database**
   - Create MySQL database
   - Execute SQL script in `docs/script_db.sql`
   - Configure connection in `server/conexion_db.js`

4. **Load sample data**
   ```bash
   node server/seeders/run_seeders.js
   ```

#### Prerequisites
- Node.js (version 14 or higher)
- MySQL
- npm or yarn


### System Execution

#### 1. Backend
```bash
node server/index.js
```
 -Expected result: `servidor prepado correctamente en http://localhost:3000`

#### 2. Frontend
```bash
npm run dev
```
 -Expected result: Vite server running on local port

### API Endpoints

#### **Customer APIs (Complete CRUD)**

##### **GET /costumers**
- **Description:** Gets all customers
- **Method:** GET
- **URL:** `http://localhost:3000/costumers`
- **Response:** JSON array with all customers
- **Usage example:**
  ```bash
  curl http://localhost:3000/costumers
  ```

##### **GET /costumers/:id_costumer**
- **Description:** Gets a specific customer by ID
- **Method:** GET
- **URL:** `http://localhost:3000/costumers/1`
- **Response:** JSON with customer data
- **Usage example:**
  ```bash
  curl http://localhost:3000/costumers/1
  ```

##### **GET /costumers/dni/:dni**
- **Description:** Searches customer by DNI number
- **Method:** GET
- **URL:** `http://localhost:3000/costumers/dni/12345678`
- **Response:** JSON with customer data
- **Usage example:**
  ```bash
  curl http://localhost:3000/costumers/dni/12345678
  ```

##### **GET /costumers/email/:email**
- **Description:** Searches customer by email address
- **Method:** GET
- **URL:** `http://localhost:3000/costumers/email/user@email.com`
- **Response:** JSON with customer data
- **Usage example:**
  ```bash
  curl http://localhost:3000/costumers/email/user@email.com
  ```

##### **POST /costumers**
- **Description:** Creates a new customer
- **Method:** POST
- **URL:** `http://localhost:3000/costumers`
- **Required body:**
  ```json
  {
    "name_costumer": "John Doe",
    "dni": "12345678",
    "adress": "Street 123",
    "phone": "3001234567",
    "email": "john@email.com"
  }
  ```
- **Validations:** Unique DNI and email, required fields
- **Response:** Status 201 with created customer
- **Usage example:**
  ```bash
  curl -X POST http://localhost:3000/costumers \
    -H "Content-Type: application/json" \
    -d '{
      "name_costumer": "John Doe",
      "dni": "12345678",
      "adress": "Street 123",
      "phone": "3001234567",
      "email": "john@email.com"
    }'
  ```

##### **PUT /costumers/:id_costumer**
- **Description:** Updates an existing customer
- **Method:** PUT
- **URL:** `http://localhost:3000/costumers/1`
- **Required body:** Same format as POST
- **Validations:** Customer must exist, unique DNI and email
- **Response:** Updated customer
- **Usage example:**
  ```bash
  curl -X PUT http://localhost:3000/costumers/1 \
    -H "Content-Type: application/json" \
    -d '{
      "name_costumer": "John Doe Updated",
      "dni": "12345678",
      "adress": "New Street 456",
      "phone": "3001234567",
      "email": "john.new@email.com"
    }'
  ```

##### **DELETE /costumers/:id_costumer**
- **Description:** Deletes a customer
- **Method:** DELETE
- **URL:** `http://localhost:3000/costumers/1`
- **Validations:** Customer must exist
- **Response:** Deletion confirmation
- **Usage example:**
  ```bash
  curl -X DELETE http://localhost:3000/costumers/1
  ```

#### **Financial Reports APIs (Postman Only)**

##### **GET /reports/total-pagado-por-cliente**
- **Description:** Total paid by each customer
- **Method:** GET
- **URL:** `http://localhost:3000/reports/total-pagado-por-cliente`
- **Response:** List of customers with total amounts paid
- **Use:** Income control and balance verification

##### **GET /reports/facturas-pendientes**
- **Description:** Invoices not fully paid
- **Method:** GET
- **URL:** `http://localhost:3000/reports/facturas-pendientes`
- **Response:** Pending invoices with customer information
- **Use:** Collection management and follow-up

##### **GET /reports/transacciones-por-plataforma/:platform**
- **Description:** Transactions from a specific platform
- **Method:** GET
- **URL:** `http://localhost:3000/reports/transacciones-por-plataforma/Nequi`
- **Response:** Platform transactions with details
- **Use:** Analysis by payment platform


### Database Structure

#### Table: `costumers`
```sql
CREATE TABLE costumers (
  id_costumer int NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name_costumer varchar(100) NOT NULL,
  dni varchar(50) NOT NULL UNIQUE,
  adress varchar(100) DEFAULT NULL,
  phone varchar(30) not null,
  email varchar(100) not null,
  created_at timestamp default current_timestamp,
  updated_at timestamp default current_timestamp on update current_timestamp
);
```

#### Table: `invoices`
```sql
CREATE TABLE invoices (
  invoice varchar(50) NOT NULL PRIMARY KEY,
  id_costumer int NOT NULL,
  period_billing varchar(8) DEFAULT NULL,
  invoiced_amount decimal(12,2) DEFAULT 0,
  amount_paid decimal(12,2) DEFAULT 0,
  FOREIGN KEY (id_costumer) REFERENCES costumers (id_costumer),
  created_at timestamp default current_timestamp,
  updated_at timestamp default current_timestamp on update current_timestamp
);
```

#### Table: `transactions`
```sql
CREATE TABLE transactions (
  id_transaction varchar(80) NOT NULL PRIMARY KEY,
  date_time datetime NOT NULL,
  transaction_amount decimal(12,2) NOT NULL,
  state enum('pendiente','fallida','completada') DEFAULT NULL,
  transaction_type varchar(50) NOT NULL,
  platform varchar(100) NOT NULL,
  invoice varchar(30) NOT NULL,
  FOREIGN KEY (invoice) REFERENCES invoices (invoice),
  created_at timestamp default current_timestamp,
  updated_at timestamp default current_timestamp on update current_timestamp
);
```

### Frontend Features

- **Visualization:** Responsive table with all customers
- **Smart form:**
  - **Create:** Clean form for new customers
  - **Edit:** Automatic loading of existing data
  - **Validation:** Required fields and email format
- **Per-customer actions:**
  - **Edit:** Yellow button that loads data into form
  - **Delete:** Red button with confirmation
- **State management:**
  - Form resets after operations
  - Table updates automatically
  - Error handling with alerts
- **Responsive:** Adaptive design with Bootstrap 5.3.7

### Technologies Used

- **Backend:** Node.js, Express.js, MySQL
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **CSS Framework:** Bootstrap 5.3.7
- **Database:** MySQL
- **Development:** Vite


## Coder 
- **Lilibeth Muñoz Lopez**
-  **Clan Sierra**
-  **lilibethmuoz@gmail.com**