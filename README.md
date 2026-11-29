
# CITY-BANK – Online Banking Application

## 📌 Project Overview

CITY-BANK is a web-based Online Banking Application developed to provide customers with a simple and convenient banking experience. The system allows customers to create accounts, log in, check their account balance, deposit and withdraw money, view transaction history, and manage their profile.

The application also provides an Admin Dashboard through which the administrator can manage customer accounts, search for customers, view customer details, update customer information, and activate or deactivate customer accounts.

The project is developed using React.js for the frontend, Java Spring Boot for the backend, and MySQL for database management.

---

## 🎯 Project Objectives

- To provide an easy-to-use online banking platform.
- To reduce the need for customers to visit a bank branch for basic banking operations.
- To provide account management facilities.
- To allow customers to perform basic banking transactions online.
- To provide administrators with customer management facilities.
- To display basic bank information through a public dashboard.
- To maintain customer and transaction information in a database.

---

## ❗ Problem Statement

Traditional banking systems often require customers to visit bank branches for basic banking activities such as checking balances, depositing money, withdrawing money, and accessing account information.

These activities can consume time and create inconvenience for customers.

Therefore, there is a need for an online banking system that provides essential banking services through a user-friendly web application.

CITY-BANK aims to provide a digital platform where customers can access basic banking services and administrators can efficiently manage customer accounts.

---

## 💡 Proposed System

CITY-BANK provides an online banking platform with separate functionalities for public users, registered customers, and administrators.

The system includes:

- A public dashboard displaying bank information and total registered customers.
- Customer registration and login.
- Customer dashboard with account information.
- Balance enquiry.
- Money deposit and withdrawal.
- Transaction history.
- Customer profile management.
- Admin login and dashboard.
- Customer search and account management.
- Customer account activation and deactivation.

---

## ✨ Features

### 1. Public Dashboard

- Professional and responsive home dashboard.
- Displays CITY-BANK introduction and banking information.
- Shows the total number of registered customers.
- Displays available banking services.
- Provides navigation to customer login and account registration.

### 2. Customer Module

- New customer registration.
- Customer login.
- View personal profile.
- Check account balance.
- Deposit money.
- Withdraw money.
- View transaction history.
- Access banking services through the customer dashboard.

### 3. Admin Module

- Admin login.
- Admin dashboard.
- View all registered customers.
- Search customers using account number.
- View customer details.
- Update customer information.
- Activate customer accounts.
- Deactivate customer accounts.

### 4. User Interface

- Navy and Gold theme.
- Responsive dashboard layouts.
- Navigation bar.
- Reusable components.
- Consistent page styling.
- Separate public, customer, and admin interfaces.

---

## 🏦 Main Modules

| Module | Description |
|---|---|
| Public Dashboard | Displays bank information, services, and total customers |
| Registration | Allows new customers to create an account |
| Customer Login | Provides customer authentication |
| Customer Dashboard | Displays customer account information and services |
| Profile Management | Allows customers to view their profile |
| Balance Enquiry | Displays the current account balance |
| Deposit | Allows customers to deposit money |
| Withdrawal | Allows customers to withdraw money |
| Transaction History | Displays previous banking transactions |
| Admin Login | Provides administrator access |
| Admin Dashboard | Displays administrative functions |
| Customer Management | Allows the admin to search, view, and update customers |
| Account Status Management | Allows the admin to activate or deactivate accounts |

---

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Bootstrap Icons
- Axios
- React Router DOM
- Vite

### Backend
- Java
- Spring Boot
- Spring Web
- REST APIs
- Maven

### Database
- MySQL

### Development Tools
- Visual Studio Code
- Eclipse IDE
- Git
- GitHub
- GitHub Desktop
- Postman

---

## 🏗️ System Architecture

CITY-BANK follows a three-layer architecture.

1. **Presentation Layer:** React.js provides the user interface and handles user interactions.
2. **Application Layer:** Java Spring Boot handles business logic and REST API requests.
3. **Database Layer:** MySQL stores customer account details and transaction information.

### Application Workflow

```text
        USER / ADMIN
             |
             v
      REACT.JS FRONTEND
             |
             v
       AXIOS / REST API
             |
             v
     JAVA SPRING BOOT
             |
             v
        MYSQL DATABASE
```

---

## 📂 Project Structure

```text
CITY-BANK/
│
├── Online_Banking_Frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── Components/
│   │   ├── Pages/
│   │   ├── data/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── package.json
│   └── index.html
│
├── Online_Banking_Application/
│   │
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/app/
│   │   │   │       ├── controller/
│   │   │   │       ├── model/
│   │   │   │       ├── repository/
│   │   │   │       └── service/
│   │   │   │
│   │   └── resources/
│   │       └── application.properties
│   │
│   ├── pom.xml
│   └── mvnw.cmd
│
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Install the following software:

- Java JDK
- Node.js and npm
- MySQL Server
- Visual Studio Code or Eclipse IDE

### 1. Clone the Repository

```bash
git clone https://github.com/viniket1904/CITY-BANK.git
```

### 2. Setup the Database

1. Start MySQL Server.
2. Create a database for the application.
3. Open the backend `application.properties` file.
4. Configure the database URL, username, and password according to your MySQL setup.

### 3. Run the Backend

Open a terminal inside the `Online_Banking_Application` folder.

Run:

```bash
.\mvnw.cmd spring-boot:run
```

The Spring Boot backend runs at:

```text
http://localhost:8080
```

### 4. Run the Frontend

Open another terminal inside the `Online_Banking_Frontend` folder.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

---

## 🔄 Application Workflow

1. Users visit the public CITY-BANK dashboard.
2. Users can view bank information and the total registered customer count.
3. New customers can register for an account.
4. Registered customers can log in.
5. Customers can access their dashboard and banking services.
6. Customers can check their balance, deposit money, withdraw money, and view transaction history.
7. Administrators can log in through the Admin section.
8. Administrators can view, search, and manage customer accounts.
9. Administrators can update customer information and account status.

---

## 🌟 Advantages

- Easy-to-use online banking interface.
- Reduces the need for branch visits for basic banking activities.
- Centralized customer management.
- Separate customer and administrator functionalities.
- Convenient access to account information.
- Responsive and organized user interface.
- Database-backed application.

---

## 🚀 Future Scope

- Integration of online payment gateways.
- OTP-based authentication.
- Email and SMS notifications.
- Improved account security.
- Mobile application development.
- Loan management functionality.
- Fund transfer between bank accounts.
- Downloadable account statements.
- Deployment to a cloud hosting platform.

---

## 🎓 Conclusion

CITY-BANK is an Online Banking Application designed to simplify basic banking activities through a web-based platform.

The project provides separate interfaces for public users, customers, and administrators. Customers can access essential banking services, while administrators can manage customer accounts through the Admin Dashboard.

By using React.js, Java Spring Boot, and MySQL, the application demonstrates the implementation of a full-stack web application with frontend development, backend processing, REST API communication, and database integration.

---

## 👨‍💻 Developer

**Viniket Vilas Pawar**

Computer Science and Engineering

GitHub: [viniket1904](https://github.com/viniket1904)

Project Repository: [CITY-BANK](https://github.com/viniket1904/CITY-BANK)

---

⭐ If you find this project useful, feel free to explore the repository.
