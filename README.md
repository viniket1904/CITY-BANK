# CITY-BANK – Online Banking Application

**A Web-Based Banking Management System Using React.js, Spring Boot and MySQL**

## 1. Introduction

CITY-BANK is a web-based online banking application designed to make basic banking operations easier, faster and more convenient. The application provides separate interfaces for customers and administrators.

Customers can register, log in, view their account information, check their balance, deposit and withdraw money, view transaction history and update their profile details.

The administrator can manage customer information, search for accounts, view customer details, update account information and manage account status.

The application uses React.js for the frontend, Java Spring Boot for the backend and MySQL for database management.

## 2. Project Objectives

The main objectives of CITY-BANK are:

- To provide an easy-to-use online banking interface.
- To simplify common banking operations.
- To maintain customer and account information digitally.
- To provide transaction management functionality.
- To allow administrators to manage customer accounts.
- To connect the frontend and backend through REST APIs.
- To store and manage application data using MySQL.

## 3. Problem Statement

Traditional banking operations often require customers to visit a bank branch for routine activities. This can involve waiting time and additional effort.

Managing customer information and account activities manually can also make administration more difficult.

CITY-BANK aims to provide a web-based platform where customers can perform supported banking operations through an online interface, while administrators can manage customer records from a centralized dashboard.

## 4. Proposed System

The proposed system is a web-based banking application with two main modules:

**Customer Module:** Provides access to customer registration, login, account information, balance checking, deposits, withdrawals, transaction history and profile management.

**Admin Module:** Provides administrative access to customer records, customer search, customer details, customer information updates and account status management.

The React.js frontend communicates with the Spring Boot backend through REST APIs. MySQL is used to store application data.

## 5. System Architecture

CITY-BANK follows a three-layer application structure.

```text
       CUSTOMER / ADMIN
              |
              |
       REACT.JS FRONTEND
              |
              |
          REST APIs
              |
              |
       SPRING BOOT BACKEND
              |
              |
        SPRING DATA JPA
              |
              |
          MYSQL DATABASE
```

### Architecture Components

**Presentation Layer**
- Developed using React.js.
- Displays application pages and forms.
- Handles user interactions.
- Communicates with the backend using Axios.

**Application Layer**
- Developed using Java and Spring Boot.
- Handles application requests.
- Implements banking operations and business logic.
- Exposes REST API endpoints.

**Database Layer**
- Uses MySQL.
- Stores customer, account and transaction-related information.
- Supports data retrieval and updates through the backend.

## 6. Main Modules

### 6.1 Customer Module

The customer module provides the following functionalities:

**Registration**
- Allows new customers to register.
- Collects the required customer information.
- Creates a customer account.

**Login**
- Allows registered customers to access their accounts.
- Provides access to customer-specific pages.

**Dashboard**
- Displays customer banking information.
- Provides navigation to available banking services.

**Balance Enquiry**
- Allows customers to check their account balance.

**Deposit Money**
- Allows customers to deposit money into their accounts.
- Updates the account balance.

**Withdraw Money**
- Allows customers to withdraw money from their accounts.
- Updates the account balance according to the withdrawal.

**Transaction History**
- Displays previous banking transactions.
- Helps customers review their account activities.

**Profile Management**
- Allows customers to view their profile.
- Supports updating customer details.

### 6.2 Admin Module

The admin module provides administrative functionalities:

**Admin Login**
- Provides access to the admin dashboard.

**Customer Management**
- Displays the list of registered customers.
- Allows the administrator to view customer records.

**Customer Search**
- Supports searching for customers using their account number.

**View Customer Details**
- Displays the selected customer's information.

**Update Customer Details**
- Allows the administrator to modify customer information.

**Account Status Management**
- Allows the administrator to activate or deactivate customer accounts.

## 7. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Frontend functionality |
| HTML5 | Page structure |
| CSS3 | Styling and layout |
| Bootstrap | UI components and responsive design |
| Axios | HTTP communication |
| Java | Backend programming |
| Spring Boot | Backend application development |
| Spring Data JPA | Database interaction |
| REST APIs | Frontend-backend communication |
| MySQL | Database management |
| Maven | Backend dependency and build management |
| VS Code | Frontend development |
| Eclipse IDE | Backend development |

## 8. Project Folder Structure

```text
CITY-BANK/
│
├── Online_Banking_Frontend/
│   │
│   ├── public/
│   ├── src/
│   │   ├── Components/
│   │   ├── Pages/
│   │   ├── data/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── index.html
│
├── Online_Banking_Application/
│   │
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/app/
│   │       │       ├── controller/
│   │       │       ├── model/
│   │       │       ├── repository/
│   │       │       └── service/
│   │       │
│   │       └── resources/
│   │           └── application.properties
│   │
│   └── pom.xml
│
└── README.md
```

## 9. Requirements

### Hardware Requirements
- Computer or laptop
- Minimum 4 GB RAM recommended
- Internet connection for installing dependencies

### Software Requirements
- Windows, Linux or macOS
- Java Development Kit (JDK)
- Node.js and npm
- MySQL Server
- Visual Studio Code or another suitable frontend editor
- Eclipse IDE or another Java IDE
- Modern web browser

## 10. Installation and Execution

### Step 1: Clone the Repository

Open a terminal and execute:

```bash
git clone https://github.com/viniket1904/CITY-BANK.git
```

Open the downloaded CITY-BANK folder in your code editor.

### Step 2: Configure MySQL

1. Start the MySQL server.
2. Create the database required by the application.
3. Open the backend configuration file:

`Online_Banking_Application/src/main/resources/application.properties`

4. Configure the database URL, username and password according to your local MySQL setup.

### Step 3: Start the Backend

Open a terminal inside the `Online_Banking_Application` folder.

Execute:

```bash
.\mvnw.cmd spring-boot:run
```

The Spring Boot backend runs at:

`http://localhost:8080`

### Step 4: Start the Frontend

Open another terminal inside the `Online_Banking_Frontend` folder.

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite. The default address is:

`http://localhost:5173`

**Important:** Keep the backend and frontend running in separate terminals while testing the application.

## 11. Application Workflow

1. The customer opens the CITY-BANK application.
2. A new customer can register using the registration page.
3. Registered customers can log in.
4. After login, customers can access the dashboard.
5. Customers can use the available banking services.
6. Banking requests are processed by the backend.
7. Application data is stored and managed in MySQL.
8. The administrator logs in through the admin login page.
9. The administrator can view, search and manage customer accounts.

## 12. Advantages

- Simple and user-friendly interface.
- Centralized customer information management.
- Convenient access to supported banking operations.
- Separate customer and administrator modules.
- Organized transaction history.
- Reduced dependence on manual record management.
- Modular frontend and backend architecture.
- Database-backed application functionality.

## 13. Future Scope

The application can be enhanced with additional features in future versions, such as:

- OTP-based authentication.
- Email and SMS notifications.
- Improved authentication and authorization.
- Online fund transfers between accounts.
- PDF account statements.
- Loan application management.
- Mobile application support.
- Enhanced reporting and analytics.
- Additional security and audit features.

## 14. Conclusion

CITY-BANK demonstrates the development of a web-based online banking application using modern frontend and backend technologies.

The project combines React.js, Java Spring Boot and MySQL to provide customer banking functionalities and administrative customer management.

It provides practical experience in frontend development, backend programming, REST API integration, database management and full-stack application development.

## 15. Developer Information

**Developer:** Viniket Vilas Pawar

**Department:** Computer Science and Engineering

**Project Name:** CITY-BANK – Online Banking Application

## 16. GitHub Repository

Source code and project files:

https://github.com/viniket1904/CITY-BANK

---

**CITY-BANK – Simplifying Banking Through Technology.**