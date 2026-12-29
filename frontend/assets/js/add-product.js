
document.addEventListener("DOMContentLoaded", () => {
    const productForm = document.getElementById("addProductForm");
    const imageInput = document.getElementById("productImage");
    const uploadArea = document.getElementById("productUploadArea");
    const uploadPlaceholder = document.getElementById("uploadPlaceholder");
    const imagePreview = document.getElementById("productImagePreview");
    const removeImageBtn = document.getElementById("removeProductImage");
    const resetBtn = document.getElementById("resetProductForm");
    const messageBox = document.getElementById("productFormMessage");

    if (!productForm) return;

    const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
    const ALLOWED_IMAGE_TYPES = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    let currentImageURL = null;

    // =====================================
    // Message Handler
    // =====================================

    function showMessage(message, type = "success") {
        if (!messageBox) return;

        messageBox.textContent = message;
        messageBox.className = `product-form-message show ${type}`;

        messageBox.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    }

    function clearMessage() {
        if (!messageBox) return;

        messageBox.textContent = "";
        messageBox.className = "product-form-message";
    }

    // =====================================
    // Image Preview
    // =====================================

    function clearImagePreview() {
        if (currentImageURL) {
            URL.revokeObjectURL(currentImageURL);
            currentImageURL = null;
        }

        if (imageInput) {
            imageInput.value = "";
        }

        if (imagePreview) {
            imagePreview.removeAttribute("src");
            imagePreview.classList.remove("show");
            imagePreview.style.display = "none";
        }

        if (uploadPlaceholder) {
            uploadPlaceholder.style.display = "flex";
        }

        if (uploadArea) {
            uploadArea.classList.remove("has-image");
        }

        if (removeImageBtn) {
            removeImageBtn.hidden = true;
        }
    }

    function displayImage(file) {
        if (!file) return;

        clearMessage();

        if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
            showMessage(
                "Invalid image format. Please select a PNG, JPG, or WEBP image.",
                "error"
            );
            return;
        }

        if (file.size > MAX_IMAGE_SIZE) {
            showMessage(
                "Image size must not exceed 5MB.",
                "error"
            );
            return;
        }

        if (currentImageURL) {
            URL.revokeObjectURL(currentImageURL);
        }

        currentImageURL = URL.createObjectURL(file);

        if (imagePreview) {
            imagePreview.src = currentImageURL;
            imagePreview.classList.add("show");
            imagePreview.style.display = "block";
        }

        if (uploadPlaceholder) {
            uploadPlaceholder.style.display = "none";
        }

        if (uploadArea) {
            uploadArea.classList.add("has-image");
        }

        if (removeImageBtn) {
            removeImageBtn.hidden = false;
        }
    }

    // Image Input Change

    if (imageInput) {
        imageInput.addEventListener("change", () => {
            const file = imageInput.files[0];

            if (file) {
                displayImage(file);
            }
        });
    }

    // Remove Image

    if (removeImageBtn) {
        removeImageBtn.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();

            clearImagePreview();
            clearMessage();
        });
    }

    // =====================================
    // Drag and Drop
    // =====================================

    if (uploadArea && imageInput) {
        uploadArea.addEventListener("dragover", (event) => {
            event.preventDefault();
            uploadArea.classList.add("drag-over");
        });

        uploadArea.addEventListener("dragleave", (event) => {
            if (!uploadArea.contains(event.relatedTarget)) {
                uploadArea.classList.remove("drag-over");
            }
        });

        uploadArea.addEventListener("drop", (event) => {
            event.preventDefault();
            uploadArea.classList.remove("drag-over");

            const file = event.dataTransfer.files[0];

            if (!file) return;

            displayImage(file);

            if (
                ALLOWED_IMAGE_TYPES.includes(file.type) &&
                file.size <= MAX_IMAGE_SIZE
            ) {
                const transfer = new DataTransfer();
                transfer.items.add(file);
                imageInput.files = transfer.files;
            }
        });
    }

    // =====================================
    // Form Validation
    // =====================================

    function validateForm() {
        const requiredFields = productForm.querySelectorAll(
            "input[required], select[required], textarea[required]"
        );

        let firstInvalidField = null;

        requiredFields.forEach((field) => {
            field.classList.remove("field-invalid");

            if (!field.checkValidity()) {
                field.classList.add("field-invalid");

                if (!firstInvalidField) {
                    firstInvalidField = field;
                }
            }
        });

        const numericFields = [
            "purchasePrice",
            "sellingPrice",
            "wholesalePrice",
            "taxRate",
            "openingStock",
            "minimumStock"
        ];

        for (const fieldId of numericFields) {
            const field = document.getElementById(fieldId);

            if (!field || field.value.trim() === "") continue;

            const value = Number(field.value);

            if (!Number.isFinite(value) || value < 0) {
                field.classList.add("field-invalid");

                if (!firstInvalidField) {
                    firstInvalidField = field;
                }
            }
        }

        const taxField = document.getElementById("taxRate");

        if (taxField && taxField.value.trim() !== "") {
            const tax = Number(taxField.value);

            if (tax > 100) {
                taxField.classList.add("field-invalid");

                if (!firstInvalidField) {
                    firstInvalidField = taxField;
                }
            }
        }

        if (firstInvalidField) {
            firstInvalidField.focus();

            firstInvalidField.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            return false;
        }

        return true;
    }

    // Remove invalid style while editing

    productForm.addEventListener("input", (event) => {
        if (event.target.matches("input, select, textarea")) {
            event.target.classList.remove("field-invalid");
            clearMessage();
        }
    });

    productForm.addEventListener("change", (event) => {
        if (event.target.matches("input, select, textarea")) {
            event.target.classList.remove("field-invalid");
        }
    });

    // =====================================
    // Form Submit
    // =====================================

    productForm.addEventListener("submit", (event) => {
        event.preventDefault();
        clearMessage();

        if (!validateForm()) {
            showMessage(
                "Please review the highlighted fields and correct the errors.",
                "error"
            );
            return;
        }

        // Normalize SKU

        const skuField = document.getElementById("productSKU");

        if (skuField) {
            skuField.value = skuField.value.trim().toUpperCase();
        }

        showMessage(
            "Product details validated successfully. Saving products will be available after backend integration.",
            "success"
        );
    });

    // =====================================
    // Reset Form
    // =====================================

    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            const shouldReset = window.confirm(
                "Are you sure you want to reset all product information?"
            );

            if (!shouldReset) return;

            productForm.reset();
            clearImagePreview();
            clearMessage();

            productForm.querySelectorAll(".field-invalid").forEach((field) => {
                field.classList.remove("field-invalid");
            });

            const activeCheckbox = document.getElementById("productStatus");

            if (activeCheckbox) {
                activeCheckbox.checked = true;
            }

            showMessage(
                "The product form has been reset.",
                "success"
            );
        });
    }


    // =====================================
    // Brand Custom Combobox
    // =====================================

    const brandCombobox = document.getElementById("brandCombobox");
    const brandInput = document.getElementById("productBrand");
    const brandDropdown = document.getElementById("brandDropdown");

    if (brandCombobox && brandInput && brandDropdown) {

        const brandOption = brandDropdown.querySelector(".brand-option");

        function openBrandDropdown() {
            brandDropdown.hidden = false;
            brandInput.setAttribute("aria-expanded", "true");
        }

        function closeBrandDropdown() {
            brandDropdown.hidden = true;
            brandInput.setAttribute("aria-expanded", "false");
        }

        // Open dropdown when clicking or focusing the input

        brandInput.addEventListener("focus", openBrandDropdown);
        brandInput.addEventListener("click", openBrandDropdown);

        // Select No Brand

        if (brandOption) {
            brandOption.addEventListener("click", () => {
                brandInput.value = brandOption.dataset.value;
                closeBrandDropdown();
                brandInput.focus();
                brandInput.dispatchEvent(
                    new Event("input", { bubbles: true })
                );
            });
        }

        // Close dropdown when clicking outside

        document.addEventListener("click", (event) => {
            if (!brandCombobox.contains(event.target)) {
                closeBrandDropdown();
            }
        });

        // Keyboard interaction

        brandInput.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {
                closeBrandDropdown();
            }

            if (event.key === "ArrowDown") {
                event.preventDefault();
                openBrandDropdown();

                if (brandOption) {
                    brandOption.focus();
                }
            }
        });

        if (brandOption) {
            brandOption.addEventListener("keydown", (event) => {
                if (event.key === "Escape") {
                    closeBrandDropdown();
                    brandInput.focus();
                }
            });
        }

        // Reset dropdown when form resets

        productForm.addEventListener("reset", () => {
            closeBrandDropdown();
        });
    }


    // =====================================
    // Initialize
    // =====================================

    clearImagePreview();

    console.log("LenDen Add Product module initialized.");
});
