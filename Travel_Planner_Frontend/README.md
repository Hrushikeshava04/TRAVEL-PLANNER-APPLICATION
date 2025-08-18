# 🌍 Travel Planner App

A full-stack **Travel Planner** application that allows users to explore, plan, and manage their trips easily. Built using **React** (frontend) and **Spring Boot + MySQL** (backend).  

---

## 📸 Preview

![Project Preview](https://user-images.githubusercontent.com/your-placeholder.png) <!-- Optional: Replace with actual preview -->

---

## 🛠️ Tech Stack

### 🚀 Frontend:
- React + Vite
- Bootstrap / Tailwind (if used)
- React Router DOM
- EmailJS (for contact)
- Axios

### 🔧 Backend:
- Java 17
- Spring Boot 3.x
- Spring Data JPA
- Hibernate
- MySQL / PlanetScale
- Maven
- HikariCP

---

## 📂 Project Structure

Final-Project/
├── travel-planner-frontend/ # React Vite frontend
│ ├── public/
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ └── App.jsx
│ └── vite.config.js
│
├── travel-planner-backend/ # Spring Boot backend
│ ├── src/
│ │ ├── main/java/com/demo/
│ │ └── main/resources/
│ └── pom.xml
└── README.md # You're here!

yaml
Copy
Edit

---

## ⚙️ Setup Instructions

### 🔗 Clone the Repository

```bash
git clone https://github.com/saihemanth517/Final-Project.git
cd Final-Project
🧠 Backend - Setup
1. Configure MySQL or PlanetScale
If using PlanetScale:

Go to https://planetscale.com

Create a new database → Select Region → Click Connect → Choose Java

Copy JDBC URL, username, and password

2. Update application.properties
Inside:
travel-planner-backend/src/main/resources/application.properties

properties
Copy
Edit
spring.datasource.url=jdbc:mysql://localhost:3306/your-db
spring.datasource.username=root
spring.datasource.password=your-password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

server.port=8080
3. Run Backend
bash
Copy
Edit
cd travel-planner-backend
./mvnw spring-boot:run
Or run EmsBackendApplication.java in your IDE.

💻 Frontend - Setup
1. Install dependencies
bash
Copy
Edit
cd travel-planner-frontend
npm install
2. Start the frontend
bash
Copy
Edit
npm run dev
Frontend runs on: http://localhost:5173

📡 API Endpoints
Method	Endpoint	Description
GET	/api/trips	Get all trips
POST	/api/trips	Create a trip
PUT	/api/trips/{id}	Update a trip
DELETE	/api/trips/{id}	Delete a trip

🚀 Deployment
🟢 Backend:
Railway

Render

Fly.io

🔵 Frontend:
Netlify

Vercel

GitHub Pages (not ideal for Vite without build)

📧 Contact Feature
Uses EmailJS to send form messages directly to your email

Configure your form at https://www.emailjs.com/

🙋 Author
Sai Hemanth Choppadhandi
📫 GitHub: @saihemanth517

📜 License
This project is licensed under the MIT License. You are free to use, distribute, and modify with credit.

yaml
Copy
Edit

---

Let me know if you want:
- Badges (deployed links / GitHub stats)
- API documentation section with Swagger
- Postman collection export
- Screenshots added for frontend preview

I can enhance it further!








Ask ChatGPT
