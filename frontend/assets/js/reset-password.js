
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("resetPasswordForm");

    const newPassword = document.getElementById("newPassword");
    const confirmPassword = document.getElementById("confirmNewPassword");

    const newPasswordToggle = document.getElementById("newPasswordToggle");
    const confirmPasswordToggle = document.getElementById("confirmPasswordToggle");

    const strengthBar = document.getElementById("strengthBar");
    const strengthText = document.getElementById("strengthText");

    const message = document.getElementById("resetMessage");

    if (!form || !newPassword || !confirmPassword) {
        return;
    }

    // =====================================
    // Show / Hide Password
    // =====================================

    function setupPasswordToggle(input, button) {
        if (!button) return;

        button.addEventListener("click", function () {
            const isPassword = input.type === "password";

            input.type = isPassword ? "text" : "password";

            const icon = button.querySelector("i");

            if (icon) {
                icon.classList.toggle("bi-eye", !isPassword);
                icon.classList.toggle("bi-eye-slash", isPassword);
            }

            button.setAttribute(
                "aria-label",
                isPassword ? "Hide password" : "Show password"
            );
        });
    }

    setupPasswordToggle(newPassword, newPasswordToggle);
    setupPasswordToggle(confirmPassword, confirmPasswordToggle);


    // =====================================
    // Password Requirements
    // =====================================

    const requirements = {
        length: {
            element: document.getElementById("reqLength"),
            check: password => password.length >= 8
        },

        upper: {
            element: document.getElementById("reqUpper"),
            check: password => /[A-Z]/.test(password)
        },

        lower: {
            element: document.getElementById("reqLower"),
            check: password => /[a-z]/.test(password)
        },

        number: {
            element: document.getElementById("reqNumber"),
            check: password => /[0-9]/.test(password)
        },

        special: {
            element: document.getElementById("reqSpecial"),
            check: password => /[^A-Za-z0-9]/.test(password)
        }
    };


    // =====================================
    // Show Feedback
    // =====================================

    function showMessage(text, type) {
        if (!message) return;

        message.textContent = text;
        message.className = "auth-message " + type;
    }

    function clearMessage() {
        if (!message) return;

        message.textContent = "";
        message.className = "auth-message";
    }


    // =====================================
    // Update Password Strength
    // =====================================

    function updatePasswordStrength() {
        const password = newPassword.value;

        let passed = 0;

        Object.values(requirements).forEach(function (rule) {
            const isValid = rule.check(password);

            if (isValid) {
                passed++;
            }

            if (rule.element) {
                rule.element.classList.toggle("met", isValid);

                const icon = rule.element.querySelector("i");

                if (icon) {
                    icon.className = isValid
                        ? "bi bi-check-circle-fill"
                        : "bi bi-circle";
                }
            }
        });

        const levels = {
            0: { label: "Not entered", width: "0%", className: "" },
            1: { label: "Very Weak", width: "20%", className: "weak" },
            2: { label: "Weak", width: "40%", className: "weak" },
            3: { label: "Medium", width: "60%", className: "medium" },
            4: { label: "Strong", width: "80%", className: "strong" },
            5: { label: "Very Strong", width: "100%", className: "very-strong" }
        };

        const level = levels[passed];

        if (strengthBar) {
            strengthBar.style.width = level.width;
            strengthBar.className = level.className;
        }

        if (strengthText) {
            strengthText.textContent = level.label;
        }

        return passed === 5;
    }


    // =====================================
    // Confirm Password Validation
    // =====================================

    function checkPasswordMatch() {
        const password = newPassword.value;
        const confirmation = confirmPassword.value;

        if (!confirmation) {
            return false;
        }

        return password === confirmation;
    }


    // =====================================
    // Live Input Events
    // =====================================

    newPassword.addEventListener("input", function () {
        updatePasswordStrength();
        clearMessage();
    });

    confirmPassword.addEventListener("input", function () {
        clearMessage();
    });


    // =====================================
    // Form Submission
    // =====================================

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const password = newPassword.value;
        const confirmation = confirmPassword.value;

        const isPasswordStrong = updatePasswordStrength();

        if (!password) {
            showMessage("Please enter your new password.", "error");
            newPassword.focus();
            return;
        }

        if (!isPasswordStrong) {
            showMessage(
                "Please meet all five password requirements.",
                "error"
            );
            newPassword.focus();
            return;
        }

        if (!confirmation) {
            showMessage("Please confirm your new password.", "error");
            confirmPassword.focus();
            return;
        }

        if (!checkPasswordMatch()) {
            showMessage(
                "Passwords do not match. Please try again.",
                "error"
            );
            confirmPassword.focus();
            return;
        }

        showMessage(
            "Your password meets the requirements. Password reset will be available after backend integration.",
            "success"
        );
    });


    // Initial state
    updatePasswordStrength();
});
