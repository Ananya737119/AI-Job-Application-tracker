// frontend/login.js

import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

import { auth } from "./firebase-config.js";

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const forgotPassword = document.getElementById("forgotPassword");


// ===============================
// LOGIN
// ===============================
loginForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    alert("Please enter your email and password.");
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    console.log("Login successful:", userCredential.user.email);

    // Redirect after successful login
    window.location.href = "dashboard.html";

  } catch (error) {
    console.error("Login error:", error);

    let message = "Login failed. Please try again.";

    switch (error.code) {
      case "auth/invalid-credential":
        message = "Invalid email or password.";
        break;

      case "auth/user-not-found":
        message = "No account found with this email.";
        break;

      case "auth/wrong-password":
        message = "Incorrect password.";
        break;

      case "auth/invalid-email":
        message = "Please enter a valid email address.";
        break;

      case "auth/too-many-requests":
        message = "Too many login attempts. Please try again later.";
        break;

      case "auth/network-request-failed":
        message = "Network error. Please check your internet connection.";
        break;
    }

    alert(message);
  }
});


// ===============================
// FORGOT PASSWORD
// ===============================
forgotPassword?.addEventListener("click", async (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();

  if (!email) {
    alert("Please enter your email address first.");
    emailInput.focus();
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);

    alert(
      "Password reset email sent successfully. Please check your inbox."
    );

  } catch (error) {
    console.error("Password reset error:", error);

    if (error.code === "auth/user-not-found") {
      alert("No account found with this email.");
    } else if (error.code === "auth/invalid-email") {
      alert("Please enter a valid email address.");
    } else {
      alert("Unable to send reset email. Please try again.");
    }
  }
});