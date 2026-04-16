# 🎓 EduPortal - College Demo Guide

Welcome to the **EduPortal** Student Management System. This document contains all the necessary commands, SQL scripts, and details you need to smoothly present this project during your college demo. 

## 🚀 1. How to Run the Project
The project uses the Spring Boot Maven wrapper, which means it will automatically download all dependencies and start the local server. You do not need to install Maven globally.

### **Startup Command**
Open **PowerShell** or **Command Prompt** in this directory (`eduportal`) and run:
```powershell
.\mvnw.cmd spring-boot:run
```

Once the terminal outputs `Tomcat started on port 8080 (http)`, open your browser and navigate to:
👉 **[http://localhost:8080/login.html](http://localhost:8080/login.html)**

---

## 🔑 2. Demo Login Credentials
The application is pre-seeded with default users via the `DataSeeder.java` configuration, so you don't have to create users during your demo manually.

### **Teacher / Administrator Login**
*   **Role:** Teacher
*   **Username:** `teacher`
*   **Password:** `teach123`
*(Features to demo: Dashboard stats, Adding/Editing Students, Uploading study materials, assigning marks/attendance, and posting announcements).*

### **Student Logins**
*   **Role:** Student
*   **Roll Number:** `S25CSEU0638` | **Password:** `saksham` *(Saksham Kapoor)*
*   **Roll Number:** `S25CSEU0637` | **Password:** `ryansh` *(Ryansh Bhardwaj)*
*   **Roll Number:** `S25CSEU0636` | **Password:** `jyotsna` *(Jyotsna Gautam)*
*(Features to demo: Viewing dynamic passing grades, graphical percentage bars, downloading study resources, and reading announcements).*

---

## 🗄️ 3. Database Configurations (H2 vs MySQL)

### **Current Active Config: H2 (Embedded / No Setup)**
Currently, the `application.properties` is configured to use the **H2 Embedded Database** in MySQL-compatibility mode. This is the **safest** option for a college demo because it ensures the project runs on **any computer instantly** without needing Apache/XAMPP or background MySQL services running.
*(Note: Because H2 is in-memory, all data resets back to the `DataSeeder` defaults every time you stop and restart the server).*

### **Switching to Real MySQL**
If your professor requires you to demonstrate that it connects to an external MySQL server, open `src/main/resources/application.properties` and replace the H2 config with this:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/eduportal_db?createDatabaseIfNotExist=true&useSSL=false
spring.datasource.username=root
spring.datasource.password=your_actual_mysql_password
spring.jpa.hibernate.ddl-auto=update
```
*(Make sure to change `your_actual_mysql_password` to whatever you use locally, or leave it blank if no password exists).*

---

## 🔄 4. SQL Codes to Reset / Inspect Database Manually
If you switch the project to use a live **MySQL** server rather than H2, Spring Boot automatically creates the tables. However, you can use these exact SQL commands in your MySQL Workbench or PHPMyAdmin if you want to demonstrate the backend to the professor.

#### **Create / Reset Database**
```sql
-- Drop everything to completely start fresh
DROP DATABASE IF EXISTS eduportal_db;

-- Create the database
CREATE DATABASE eduportal_db;
USE eduportal_db;
```

#### **View The Table Schemas**
During the demo, if you are asked to show the schema, you can run:
```sql
SHOW TABLES;
DESCRIBE students;
DESCRIBE marks;
DESCRIBE attendance;
DESCRIBE users;
```

#### **Clear Existing Data Without Dropping Tables**
If you have entered a bunch of test data during the demo and want to clear it out to show a clean slate (Without restarting the server):
```sql
SET SQL_SAFE_UPDATES = 0;
DELETE FROM marks;
DELETE FROM attendance;
DELETE FROM files;
DELETE FROM announcements;
-- Optionally delete students entirely:
-- DELETE FROM students;
SET SQL_SAFE_UPDATES = 1;
```

---

## 💡 5. Key Talking Points for the Demo
Be prepared to mention these technical achievements when presenting:
1. **RESTful Architecture:** The backend utilizes `@RestController` endpoints mapping frontend requests natively to Java models.
2. **Spring Data JPA:** Used for seamless ORM (Object-Relational Mapping), automatically generating complex SQL queries behind the scenes instead of hardcoding them.
3. **Vanilla Frontend:** The frontend is entirely handcrafted using HTML5, CSS3, and Vanilla JavaScript (`Fetch API`), proving a strong understanding of DOM manipulation without relying on libraries like React or Bootstrap.
4. **Dynamic Statistics:** Javascript seamlessly connects arrays directly into DOM updates in the dashboards for immediate grade calculations.
5. **Secure Storage:** Uploaded files bypass the database overhead by storing the direct bitstreams into local paths natively via the `MultipartFile` handler in Spring.
