
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("forgotPasswordForm");
    const emailInput = document.getElementById("forgotEmail");
    const message = document.getElementById("forgotMessage");
    const submitButton = document.getElementById("resetLinkBtn");

    if (!form || !emailInput || !message || !submitButton) {
        return;
    }

    function showMessage(text, type) {
        message.textContent = text;
        message.className = "auth-message " + type;
    }

    function clearMessage() {
        message.textContent = "";
        message.className = "auth-message";
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    emailInput.addEventListener("input", clearMessage);

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = emailInput.value.trim();

        clearMessage();

        if (!email) {
            showMessage("Please enter your email address.", "error");
            emailInput.focus();
            return;
        }

        if (!isValidEmail(email)) {
            showMessage("Please enter a valid email address.", "error");
            emailInput.focus();
            return;
        }

        submitButton.disabled = true;
        submitButton.style.opacity = "0.7";
        submitButton.style.cursor = "not-allowed";

        showMessage(
            "Your email is valid. Password reset functionality will be available after backend integration.",
            "success"
        );

        submitButton.disabled = false;
        submitButton.style.opacity = "";
        submitButton.style.cursor = "";
    });
});
