<<<<<<< HEAD
# AI-Job-Application-tracker
# AI Job Application Tracker  A smart web application to track job applications, manage application status, and analyze job descriptions using AI. Built with HTML, CSS, JavaScript, Node.js, MongoDB, Firebase, and Gemini AI.
=======


# 🤖 AI Job Application Tracker

A professional full-stack web application that helps users **track job applications, analyze job descriptions with AI, manage application status, and organize their job search** in one place.

## 🚀 Features

* 🔐 User Authentication with Firebase
* 📊 Job Application Dashboard
* 📝 Add, edit, and delete job applications
* 🔎 Track application status
* 🤖 AI-powered Job Description Analysis
* 📄 Resume/Application management
* 📈 Application statistics
* 🔔 Application status tracking
* 📱 Fully responsive UI
* 🌙 Modern professional interface
* 🔒 Secure backend API

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript
* Firebase Authentication

### Backend

* Node.js
* Express.js
* MongoDB
* Firebase Admin SDK

### AI

* Google Gemini API

### Development Tools

* Git & GitHub
* VS Code
* Nodemon
* REST API

## 📁 Project Structure


AI-Job-Application-Tracker/
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── signup.html
│   ├── app.js
│   ├── auth.css
│   └── firebase-config.js
│
├── backend/
│   ├── server.js
│   ├── firebase.js
│   ├── gemini.js
│   ├── routes/
│   ├── controllers/
│   └── models/
│
├── .env
├── .gitignore
├── package.json
└── README.md


## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/Ananya737119/AI-Job-Application-Tracker.git
cd AI-Job-Application-Tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

GEMINI_API_KEY=your_gemini_api_key

FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_firebase_client_email
FIREBASE_PRIVATE_KEY="your_firebase_private_key"
```

> ⚠️ Never upload `.env` or Firebase private keys to GitHub.

### 4. Start the development server

```bash
npm run dev
```

The application will run locally at:

```text
http://localhost:5000
```

## 🤖 AI Job Description Analysis

The application uses Gemini AI to analyze job descriptions and provide useful information such as:

* Required skills
* Technical skills
* Experience requirements
* Important keywords
* Job responsibilities
* Candidate skill matching
* Improvement suggestions

## 📊 Dashboard

The dashboard can help users monitor:

| Metric             | Description                    |
| ------------------ | ------------------------------ |
| Total Applications | Number of jobs applied for     |
| Applied            | Applications submitted         |
| Interview          | Interview-stage applications   |
| Selected           | Successful applications        |
| Rejected           | Rejected applications          |
| Pending            | Applications awaiting response |

## 🔐 Security

The project follows basic security practices:

* Firebase Authentication
* Environment variables for secrets
* Protected backend APIs
* Secure Firebase Admin configuration
* `.gitignore` for sensitive files

## 🎯 Future Improvements

* 📧 Email notifications
* 📅 Interview calendar
* 📄 AI resume analyzer
* 🎯 Job recommendation system
* 📊 Advanced analytics
* 🔗 Job-board API integration
* 🧠 Resume-to-job matching
* ☁️ Cloud deployment

## 👩‍💻 Author

**Ananya Sinha**

B.Tech CSE Student
Roorkee Institute of Technology

### 💡 Project Goal

This project is designed to make the job-search process more **organized, intelligent, and efficient** by combining job application tracking with AI-powered analysis.

## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.

---

**Built with ❤️ using Node.js, Firebase, MongoDB & Gemini AI.**
>>>>>>> 6ddff72 (Initial commit - AI Job Application Tracker)
