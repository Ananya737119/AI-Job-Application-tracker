
# AI-Job-Application-tracker
AI Job Application Tracker  A smart web application to track job applications, manage application status, and analyze job descriptions using AI. Built with HTML, CSS, JavaScript, Node.js, MongoDB, Firebase, and Gemini AI.

# 🤖 AI Job Application Tracker

An **AI-powered Job Application Management System** that helps users track job applications, manage interviews, monitor application status, and analyze job descriptions using **Gemini AI**.


## 🚀 Features

* 🔐 Firebase Email/Password Authentication
* 📋 Add and manage job applications
* 📊 Professional dashboard
* 📈 Track application status
* 🤖 Gemini AI job description analysis
* 🎯 Extract required skills and ATS keywords
* 💼 Track interviews and job offers
* 📱 Responsive user interface
* 🔒 Secure environment configuration
* ⚡ REST API-based backend



## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript
* Firebase Authentication

### Backend

* Node.js
* Express.js
* Firebase Admin SDK
* Gemini AI
* REST API



## 📁 Project Structure


AI-Job-Application-Tracker/
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── signup.html
│   ├── app.js
│   ├── style.css
│   ├── auth.css
│   └── firebase-config.js
│
├── backend/
│   ├── server.js
│   ├── firebase.js
│   ├── gemini.js
│   │
│   ├── routes/
│   │   ├── jobRoutes.js
│   │   └── aiRoutes.js
│   │
│   ├── controllers/
│   └── models/
│
├── .env
├── .gitignore
├── package.json
└── README.md




## ⚙️ Installation & Setup

### 1. Clone the Repository


git clone https://github.com/your-username/AI-Job-Application-Tracker.git


### 2. Navigate to the Project


cd AI-Job-Application-Tracker


### 3. Install Dependencies


npm install




## 🔥 Firebase Configuration

1. Open the Firebase Console.
2. Create a new Firebase project.
3. Enable **Firebase Authentication**.
4. Enable **Email/Password** sign-in.
5. Create a Firebase Web App.
6. Add your Firebase configuration to:


frontend/firebase-config.js


7. Configure Firebase Admin SDK credentials for the backend.



## 🤖 Gemini AI Configuration

Create a Gemini API key and configure it in your `.env` file.

Example:

env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key

FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_client_email
FIREBASE_PRIVATE_KEY="your_private_key"


> ⚠️ Never publish API keys, Firebase private keys, or `.env` files on GitHub.



## 🔒 Environment Security

Add the following to `.gitignore`:

text
node_modules/
.env
serviceAccountKey.json


This prevents sensitive credentials from being accidentally committed to GitHub.



## ▶️ Run the Application

Start the development server with:


npm run dev


Or run the backend directly:


node backend/server.js


The application will be available at:


http://localhost:5000




## 🧠 Gemini AI Job Analysis

The AI module analyzes job descriptions and can help identify:

* Required technical skills
* Soft skills
* ATS keywords
* Job responsibilities
* Required qualifications
* Technologies mentioned in the job description

### Example Workflow

text
Job Description
       ↓
Gemini AI Analysis
       ↓
Extract Skills
       ↓
Extract ATS Keywords
       ↓
Analyze Requirements
       ↓
Display Results




## 📊 Application Tracking

Users can manage applications through different stages:

| Status          | Description                   |
| --------------- | ----------------------------- |
| 🟡 Applied      | Application submitted         |
| 🔵 Under Review | Application is being reviewed |
| 🟣 Interview    | Interview scheduled           |
| 🟢 Selected     | Candidate selected            |
| 🔴 Rejected     | Application rejected          |
| ⚪ Withdrawn     | Application withdrawn         |



## 🔄 Application Workflow

text
User
 │
 ▼
Signup / Login
 │
 ▼
Dashboard
 │
 ├── Add Job Application
 │
 ├── Track Application
 │
 ├── Manage Interviews
 │
 ├── Track Offers
 │
 └── Analyze Job Description
          │
          ▼
      Gemini AI
          │
          ▼
   Skills + ATS Keywords


## 📸 Screenshots
<img width="1799" height="525" alt="Image" src="https://github.com/user-attachments/assets/e01091da-74c7-44cb-b588-c5600e4b8f6e" />
<img width="1588" height="912" alt="Image" src="https://github.com/user-attachments/assets/d9e10336-09d0-41da-a3f0-c922ad340070" />

<img width="1586" height="369" alt="Image" src="https://github.com/user-attachments/assets/f238537d-2773-49a9-83ca-d5e6b2446f1f" />

<img width="1605" height="924" alt="Image" src="https://github.com/user-attachments/assets/d142df4a-474e-477c-b5bf-84312138857f" />


## 🎯 Future Improvements

* 🧠 AI-powered resume matching
* 📄 Resume analysis
* 🎯 Job compatibility score
* 🤖 AI interview preparation
* 📧 Email notifications
* ⏰ Interview reminders
* 📈 Advanced application analytics
* 🌙 Dark mode
* 🔎 Advanced job search
* 🔗 LinkedIn integration
* 📱 Progressive Web App support



## 🧪 Development

Recommended development tools:

* Visual Studio Code
* Node.js
* npm
* Git
* GitHub
* Firebase
* Gemini AI



## 🔐 Security Best Practices

* Never expose Gemini API keys in frontend JavaScript.
* Never commit `.env` to GitHub.
* Keep Firebase Admin credentials on the server.
* Validate API requests on the backend.
* Use Firebase Authentication for protected user access.
* Store sensitive configuration using environment variables.



## 👩‍💻 Author

**Ananya Sinha**

B.Tech Computer Science & Engineering

Interested in:

* Frontend Development
* AI Engineering
* JavaScript
* Python
* C++
* Software Development



**Built with ❤️ using Node.js, Firebase, MongoDB & Gemini AI.**


## ⭐ Project Objective

The main objective of this project is to create a **smart and centralized job application management platform** that combines application tracking with **AI-powered job description analysis**.

It helps students and job seekers better understand job requirements, identify important ATS keywords, organize applications, and manage their overall job search process.


## 📌 Project Status

🚧 **Currently in Development**

More AI-powered features and improvements will be added in future versions.



## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ **Star** on GitHub.

