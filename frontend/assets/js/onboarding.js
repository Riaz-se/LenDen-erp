
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("onboardingForm");

    if (!form) return;

    // Elements
    const steps = document.querySelectorAll(".onboarding-form-step");
    const stepIndicators = document.querySelectorAll(".onboarding-step");

    const nextButton = document.getElementById("nextStepBtn");
    const prevButton = document.getElementById("prevStepBtn");
    const finishButton = document.getElementById("finishSetupBtn");

    const progressFill = document.getElementById("progressFill");
    const progressPercentage = document.getElementById("progressPercentage");
    const stepIndicator = document.getElementById("stepIndicator");
    const message = document.getElementById("onboardingMessage");

    const totalSteps = steps.length;
    let currentStep = 1;

    // =====================================
    // Feedback Message
    // =====================================

    function showMessage(text, type) {
        message.textContent = text;
        message.className = "onboarding-message " + type;
    }

    function clearMessage() {
        message.textContent = "";
        message.className = "onboarding-message";
    }

    // =====================================
    // Progress and Step Navigation
    // =====================================

    function updateProgress() {
        const percentage = Math.round(
            ((currentStep - 1) / (totalSteps - 1)) * 100
        );

        progressFill.style.width = percentage + "%";
        progressPercentage.textContent = percentage + "%";

        stepIndicator.textContent =
            "Step " + currentStep + " of " + totalSteps;

        stepIndicators.forEach(function (indicator, index) {
            const stepNumber = index + 1;

            indicator.classList.remove("active", "completed");

            if (stepNumber === currentStep) {
                indicator.classList.add("active");
            } else if (stepNumber < currentStep) {
                indicator.classList.add("completed");
            }
        });

        prevButton.disabled = currentStep === 1;

        if (currentStep === totalSteps) {
            nextButton.style.display = "none";
            finishButton.style.display = "inline-flex";
        } else {
            nextButton.style.display = "inline-flex";
            finishButton.style.display = "none";
        }
    }

    function showStep(stepNumber) {
        currentStep = stepNumber;

        steps.forEach(function (step) {
            const number = Number(step.dataset.formStep);

            step.classList.toggle(
                "active",
                number === currentStep
            );
        });

        updateProgress();
        clearMessage();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // =====================================
    // Step Validation
    // =====================================

    function validateCurrentStep() {
        const currentFormStep = document.querySelector(
            '[data-form-step="' + currentStep + '"]'
        );

        if (!currentFormStep) return false;

        const fields = currentFormStep.querySelectorAll(
            "input:not([type='checkbox']), select, textarea"
        );

        let isValid = true;
        let firstInvalidField = null;

        fields.forEach(function (field) {
            field.classList.remove("is-invalid", "is-valid");

            if (!field.checkValidity()) {
                isValid = false;
                field.classList.add("is-invalid");

                if (!firstInvalidField) {
                    firstInvalidField = field;
                }
            } else if (field.value.trim() !== "") {
                field.classList.add("is-valid");
            }
        });

        // Step 4 confirmation checkbox
        if (currentStep === 4) {
            const confirmation =
                document.getElementById("confirmSetup");

            if (!confirmation.checked) {
                isValid = false;
                showMessage(
                    "Please confirm that your business information is accurate.",
                    "error"
                );
            }
        }

        if (!isValid) {
            if (!message.classList.contains("error")) {
                showMessage(
                    "Please complete all required fields correctly before continuing.",
                    "error"
                );
            }

            if (firstInvalidField) {
                firstInvalidField.focus();
            }

            return false;
        }

        clearMessage();
        return true;
    }

    // =====================================
    // Continue Button
    // =====================================

    nextButton.addEventListener("click", function () {
        if (!validateCurrentStep()) return;

        if (currentStep < totalSteps) {
            showStep(currentStep + 1);
        }
    });

    // =====================================
    // Back Button
    // =====================================

    prevButton.addEventListener("click", function () {
        if (currentStep > 1) {
            showStep(currentStep - 1);
        }
    });

    // =====================================
    // Clear Invalid State While Editing
    // =====================================

    form.addEventListener("input", function (event) {
        const field = event.target;

        if (
            field.matches("input, select, textarea") &&
            field.type !== "checkbox"
        ) {
            field.classList.remove("is-invalid");
            clearMessage();
        }
    });

    form.addEventListener("change", function (event) {
        const field = event.target;

        if (field.matches("input, select, textarea")) {
            field.classList.remove("is-invalid");
            clearMessage();
        }
    });

    // =====================================
    // Final Submission
    // =====================================

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (currentStep !== totalSteps) return;

        if (!validateCurrentStep()) return;

        showMessage(
            "All business information is valid. Actual account setup and data saving will be available after Django backend integration.",
            "success"
        );
    });

    // Initial Setup
    showStep(1);
});
