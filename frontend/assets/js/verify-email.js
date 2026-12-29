
document.addEventListener("DOMContentLoaded", function () {
    const resendButton = document.getElementById("resendVerificationBtn");
    const message = document.getElementById("verifyMessage");

    if (!resendButton || !message) {
        return;
    }

    function showMessage(text, type) {
        message.textContent = text;
        message.className = "auth-message " + type;
    }

    resendButton.addEventListener("click", function () {
        showMessage(
            "Email verification functionality will be available after backend integration.",
            "info"
        );
    });
});
