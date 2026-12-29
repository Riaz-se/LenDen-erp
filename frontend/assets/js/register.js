
document.addEventListener("DOMContentLoaded", () => {
    const registerForm = document.getElementById("registerForm");

    if (!registerForm) return;

    const businessName = document.getElementById("businessName");
    const ownerName = document.getElementById("ownerName");
    const email = document.getElementById("registerEmail");
    const phone = document.getElementById("phone");
    const password = document.getElementById("registerPassword");
    const confirmPassword = document.getElementById("confirmPassword");
    const agreeTerms = document.getElementById("agreeTerms");
    const passwordToggle = document.getElementById("registerPasswordToggle");
    const message = document.getElementById("registerMessage");
    const submitButton = registerForm.querySelector(".auth-submit-btn");

    function showMessage(text, type = "error") {
        message.textContent = text;
        message.className = `auth-message ${type}`;
    }

    function clearMessage() {
        message.textContent = "";
        message.className = "auth-message";
    }

    // Password visibility
    passwordToggle?.addEventListener("click", () => {
        const isHidden = password.type === "password";

        password.type = isHidden ? "text" : "password";

        passwordToggle.innerHTML = isHidden
            ? '<i class="bi bi-eye-slash"></i>'
            : '<i class="bi bi-eye"></i>';

        passwordToggle.setAttribute(
            "aria-label",
            isHidden ? "Hide password" : "Show password"
        );
    });

    // Clear message when user edits the form
    registerForm.querySelectorAll("input").forEach((input) => {
        input.addEventListener("input", clearMessage);
        input.addEventListener("change", clearMessage);
    });

    // Registration form validation
    registerForm.addEventListener("submit", (event) => {
        event.preventDefault();
        clearMessage();

        const business = businessName.value.trim();
        const owner = ownerName.value.trim();
        const emailValue = email.value.trim();
        const phoneValue = phone.value.trim();
        const passwordValue = password.value;
        const confirmValue = confirmPassword.value;

        if (!business || !owner || !emailValue || !phoneValue ||
            !passwordValue || !confirmValue) {
            showMessage("Please complete all required fields.");
            return;
        }

        if (business.length < 2) {
            showMessage("Business name must contain at least 2 characters.");
            businessName.focus();
            return;
        }

        if (owner.length < 2) {
            showMessage("Please enter your full name.");
            ownerName.focus();
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(emailValue)) {
            showMessage("Please enter a valid email address.");
            email.focus();
            return;
        }

        if (phoneValue.length < 7 || phoneValue.length > 20) {
            showMessage("Please enter a valid phone number.");
            phone.focus();
            return;
        }

        if (passwordValue.length < 8) {
            showMessage("Password must contain at least 8 characters.");
            password.focus();
            return;
        }

        if (passwordValue !== confirmValue) {
            showMessage("Passwords do not match.");
            confirmPassword.focus();
            return;
        }

        if (!agreeTerms.checked) {
            showMessage("Please accept the Terms of Service and Privacy Policy.");
            agreeTerms.focus();
            return;
        }

        showMessage(
            "All information is valid. Account creation will be available after backend integration.",
            "info"
        );
    });
});
