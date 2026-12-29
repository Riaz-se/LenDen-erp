
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // Elements
    // =====================================

    const searchInput = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const stockFilter = document.getElementById("stockFilter");
    const statusFilter = document.getElementById("statusFilter");

    const tableBody = document.getElementById("productTableBody");
    const selectAllCheckbox = document.getElementById("selectAllProducts");

    const emptyState = document.getElementById("productEmptyState");
    const productCount = document.getElementById("productCount");

    if (!tableBody) return;

    const productRows = Array.from(
        tableBody.querySelectorAll(".product-row")
    );

    const totalProducts = productRows.length;

    // =====================================
    // Product Filtering
    // =====================================

    function filterProducts() {

        const searchTerm = searchInput.value
            .trim()
            .toLowerCase();

        const selectedCategory = categoryFilter.value;
        const selectedStock = stockFilter.value;
        const selectedStatus = statusFilter.value;

        let visibleCount = 0;

        productRows.forEach(function (row) {

            const productText = row.textContent.toLowerCase();

            const category = row.dataset.category;
            const stock = row.dataset.stock;
            const status = row.dataset.status;

            const matchesSearch =
                !searchTerm || productText.includes(searchTerm);

            const matchesCategory =
                !selectedCategory || category === selectedCategory;

            const matchesStock =
                !selectedStock || stock === selectedStock;

            const matchesStatus =
                !selectedStatus || status === selectedStatus;

            const shouldShow =
                matchesSearch &&
                matchesCategory &&
                matchesStock &&
                matchesStatus;

            row.style.display = shouldShow ? "" : "none";

            if (shouldShow) {
                visibleCount++;
            } else {
                const checkbox = row.querySelector(".product-checkbox");

                if (checkbox) {
                    checkbox.checked = false;
                }
            }

        });

        // Empty State
        emptyState.classList.toggle("show", visibleCount === 0);

        // Product Count
        if (productCount) {
            productCount.textContent =
                "Showing " + visibleCount +
                " of " + totalProducts + " sample products";
        }

        updateSelectAllState();
    }

    // =====================================
    // Select All Products
    // =====================================

    function updateSelectAllState() {

        const visibleRows = productRows.filter(function (row) {
            return row.style.display !== "none";
        });

        const visibleCheckboxes = visibleRows.map(function (row) {
            return row.querySelector(".product-checkbox");
        }).filter(Boolean);

        const selectedCount = visibleCheckboxes.filter(function (checkbox) {
            return checkbox.checked;
        }).length;

        if (!selectAllCheckbox) return;

        selectAllCheckbox.checked =
            visibleCheckboxes.length > 0 &&
            selectedCount === visibleCheckboxes.length;

        selectAllCheckbox.indeterminate =
            selectedCount > 0 &&
            selectedCount < visibleCheckboxes.length;
    }

    if (selectAllCheckbox) {

        selectAllCheckbox.addEventListener("change", function () {

            productRows.forEach(function (row) {

                if (row.style.display === "none") return;

                const checkbox = row.querySelector(".product-checkbox");

                if (checkbox) {
                    checkbox.checked = selectAllCheckbox.checked;
                }

            });

            updateSelectAllState();
        });
    }

    // =====================================
    // Individual Product Selection
    // =====================================

    productRows.forEach(function (row) {

        const checkbox = row.querySelector(".product-checkbox");

        if (!checkbox) return;

        checkbox.addEventListener("change", function () {
            updateSelectAllState();
        });

    });

    // =====================================
    // Search Events
    // =====================================

    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    // =====================================
    // Filter Events
    // =====================================

    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterProducts);
    }

    if (stockFilter) {
        stockFilter.addEventListener("change", filterProducts);
    }

    if (statusFilter) {
        statusFilter.addEventListener("change", filterProducts);
    }

    // =====================================
    // Keyboard Shortcut: Ctrl + K
    // =====================================

    document.addEventListener("keydown", function (event) {

        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {

            event.preventDefault();

            if (searchInput) {
                searchInput.focus();
            }

        }

        if (event.key === "Escape" && searchInput) {
            searchInput.value = "";
            filterProducts();
            searchInput.blur();
        }

    });

    // =====================================
    // Initial Setup
    // =====================================

    filterProducts();

});
