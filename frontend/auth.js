// =====================================
// FIREBASE AUTH - LOGIN & SIGNUP
// frontend/auth.js
// =====================================

// DOM ELEMENTS
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");


// =====================================
// SIGNUP
// =====================================

if (signupForm) {
  signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document
      .getElementById("signupName")
      .value
      .trim();

    const email = document
      .getElementById("signupEmail")
      .value
      .trim();

    const password = document
      .getElementById("signupPassword")
      .value;

    const confirmPassword = document
      .getElementById("confirmPassword")
      .value;

    const signupBtn = document.querySelector(
      "#signupForm button[type='submit']"
    );

    if (!name || !email || !password || !confirmPassword) {
      showMessage(
        "Please fill in all fields.",
        "error"
      );
      return;
    }

    if (password.length < 6) {
      showMessage(
        "Password must be at least 6 characters.",
        "error"
      );
      return;
    }

    if (password !== confirmPassword) {
      showMessage(
        "Passwords do not match.",
        "error"
      );
      return;
    }

    try {
      signupBtn.disabled = true;
      signupBtn.textContent = "Creating Account...";

      // Create Firebase user
      const userCredential =
        await auth.createUserWithEmailAndPassword(
          email,
          password
        );

      // Update user's display name
      await userCredential.user.updateProfile({
        displayName: name
      });

      showMessage(
        "Account created successfully!",
        "success"
      );

      // Redirect to dashboard
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);

    } catch (error) {
      console.error("Signup error:", error);

      showMessage(
        getFirebaseErrorMessage(error.code),
        "error"
      );

    } finally {
      signupBtn.disabled = false;
      signupBtn.textContent = "Create Account";
    }
  });
}


// =====================================
// LOGIN
// =====================================

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document
      .getElementById("loginEmail")
      .value
      .trim();

    const password = document
      .getElementById("loginPassword")
      .value;

    const loginBtn = document.querySelector(
      "#loginForm button[type='submit']"
    );

    if (!email || !password) {
      showMessage(
        "Please enter your email and password.",
        "error"
      );
      return;
    }

    try {
      loginBtn.disabled = true;
      loginBtn.textContent = "Logging in...";

      await auth.signInWithEmailAndPassword(
        email,
        password
      );

      showMessage(
        "Login successful!",
        "success"
      );

      window.location.href = "index.html";

    } catch (error) {
      console.error("Login error:", error);

      showMessage(
        getFirebaseErrorMessage(error.code),
        "error"
      );

    } finally {
      loginBtn.disabled = false;
      loginBtn.textContent = "Login";
    }
  });
}


// =====================================
// SHOW MESSAGE
// =====================================

function showMessage(message, type) {
  const messageBox =
    document.getElementById("authMessage");

  if (!messageBox) {
    alert(message);
    return;
  }

  messageBox.textContent = message;
  messageBox.className =
    `auth-message ${type}`;

  messageBox.style.display = "block";

  setTimeout(() => {
    messageBox.style.display = "none";
  }, 4000);
}


// =====================================
// FIREBASE ERROR MESSAGES
// =====================================

function getFirebaseErrorMessage(errorCode) {
  const errors = {
    "auth/email-already-in-use":
      "This email is already registered.",

    "auth/invalid-email":
      "Please enter a valid email address.",

    "auth/weak-password":
      "Password must be at least 6 characters.",

    "auth/user-not-found":
      "No account found with this email.",

    "auth/wrong-password":
      "Incorrect password. Please try again.",

    "auth/invalid-credential":
      "Incorrect email or password.",

    "auth/too-many-requests":
      "Too many attempts. Please try again later.",

    "auth/network-request-failed":
      "Network error. Please check your internet connection."
  };

  return errors[errorCode] ||
    "Something went wrong. Please try again.";
}

// =====================================
// FORGOT PASSWORD
// =====================================

const forgotPasswordLink =
  document.querySelector(".forgot-password");

if (forgotPasswordLink) {
  forgotPasswordLink.addEventListener(
    "click",
    async (event) => {
      event.preventDefault();

      const email = document
        .getElementById("loginEmail")
        .value
        .trim();

      if (!email) {
        showMessage(
          "Please enter your email address first.",
          "error"
        );

        document
          .getElementById("loginEmail")
          .focus();

        return;
      }

      try {
        forgotPasswordLink.textContent =
          "Sending...";

        forgotPasswordLink.style.pointerEvents =
          "none";

        await auth.sendPasswordResetEmail(email);

        showMessage(
          "Password reset email sent! Please check your inbox.",
          "success"
        );

      } catch (error) {
        console.error(
          "Password reset error:",
          error
        );

        showMessage(
          getFirebaseErrorMessage(error.code),
          "error"
        );

      } finally {
        forgotPasswordLink.textContent =
          "Forgot password?";

        forgotPasswordLink.style.pointerEvents =
          "auto";
      }
    }
  );
}