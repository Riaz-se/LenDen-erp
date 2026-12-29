document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const passwordToggle = document.getElementById("passwordToggle");
    const authMessage = document.getElementById("authMessage");
    const submitButton = loginForm?.querySelector(".auth-submit-btn");

    // Password Show / Hide
    if (passwordToggle && passwordInput) {
        passwordToggle.addEventListener("click", () => {
            const isPassword = passwordInput.type === "password";

            passwordInput.type = isPassword ? "text" : "password";

            passwordToggle.innerHTML = isPassword
                ? '<i class="bi bi-eye-slash"></i>'
                : '<i class="bi bi-eye"></i>';

            passwordToggle.setAttribute(
                "aria-label",
                isPassword ? "Hide password" : "Show password"
            );
        });
    }

    // Display authentication messages
    function showMessage(message, type = "error") {
        authMessage.textContent = message;
        authMessage.className = `auth-message ${type}`;
    }

    // Clear messages when user edits fields
    [emailInput, passwordInput].forEach((input) => {
        input?.addEventListener("input", () => {
            authMessage.textContent = "";
            authMessage.className = "auth-message";
        });
    });

    // Login Form Submission
    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const email = emailInput.value.trim();
            const password = passwordInput.value;

            // Required field validation
            if (!email || !password) {
                showMessage("Please enter your email and password.");
                return;
            }

            // Email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                showMessage("Please enter a valid email address.");
                emailInput.focus();
                return;
            }

            // Password validation
            if (password.length < 8) {
                showMessage("Password must contain at least 8 characters.");
                passwordInput.focus();
                return;
            }

            // Backend authentication is not connected yet
            showMessage(
                "Your information is valid. Login authentication will be available after backend integration.",
                "info"
            );
        });
    }
});
