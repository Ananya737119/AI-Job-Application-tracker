// frontend/login.js

import { auth } from "./firebase-config.js";
import {
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");
const loginButton = document.getElementById("loginButton");

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    showMessage("Please enter email and password.", "error");
    return;
  }

  try {
    loginButton.disabled = true;
    loginButton.textContent = "Logging in...";

    await signInWithEmailAndPassword(auth, email, password);

    showMessage("Login successful! Redirecting...", "success");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);

  } catch (error) {
    console.error("Login Error:", error);

    let errorMessage = "Login failed. Please try again.";

    switch (error.code) {
      case "auth/invalid-email":
        errorMessage = "Please enter a valid email address.";
        break;

      case "auth/user-not-found":
        errorMessage = "No account found with this email.";
        break;

      case "auth/wrong-password":
        errorMessage = "Incorrect password.";
        break;

      case "auth/invalid-credential":
        errorMessage = "Invalid email or password.";
        break;

      case "auth/too-many-requests":
        errorMessage = "Too many login attempts. Please try again later.";
        break;

      case "auth/user-disabled":
        errorMessage = "This account has been disabled.";
        break;
    }

    showMessage(errorMessage, "error");

    loginButton.disabled = false;
    loginButton.textContent = "Login";
  }
});

function showMessage(text, type) {
  if (!message) return;

  message.textContent = text;
  message.className = `message ${type}`;
}