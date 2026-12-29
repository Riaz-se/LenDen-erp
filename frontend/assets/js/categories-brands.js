
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // Elements
    // =====================================

    const categoryTab = document.getElementById("categoryTab");
    const brandTab = document.getElementById("brandTab");

    const categoriesPanel = document.getElementById("categoriesPanel");
    const brandsPanel = document.getElementById("brandsPanel");

    const addCategoryBtn = document.getElementById("addCategoryBtn");
    const addBrandBtn = document.getElementById("addBrandBtn");

    const categorySearch = document.getElementById("categorySearch");
    const brandSearch = document.getElementById("brandSearch");

    const categoryStatusFilter = document.getElementById("categoryStatusFilter");
    const brandStatusFilter = document.getElementById("brandStatusFilter");

    const categoryTableBody = document.getElementById("categoryTableBody");
    const brandTableBody = document.getElementById("brandTableBody");

    // =====================================
    // Temporary Frontend Data
    // Backend Integration Pending
    // =====================================

    let categories = [];
    let brands = [];

    let editingCategoryId = null;
    let editingBrandId = null;

    let nextCategoryId = 1;
    let nextBrandId = 1;

    // =====================================
    // Tab Switching
    // =====================================

    function showCategories() {
        categoryTab.classList.add("active");
        brandTab.classList.remove("active");

        categoriesPanel.hidden = false;
        brandsPanel.hidden = true;
    }

    function showBrands() {
        brandTab.classList.add("active");
        categoryTab.classList.remove("active");

        brandsPanel.hidden = false;
        categoriesPanel.hidden = true;
    }

    categoryTab.addEventListener("click", showCategories);
    brandTab.addEventListener("click", showBrands);

    // =====================================
    // Helpers
    // =====================================

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }

    function updateCounts() {
        categoryTab.querySelector("span").textContent = categories.length;
        brandTab.querySelector("span").textContent = brands.length;
    }

    function getEmptyRow(message) {
        return `
            <tr>
                <td colspan="5" class="management-empty">
                    ${escapeHTML(message)}
                </td>
            </tr>
        `;
    }

    // =====================================
    // Category Rendering
    // =====================================

    function renderCategories() {

        const searchTerm = categorySearch.value.trim().toLowerCase();
        const statusFilter = categoryStatusFilter.value;

        const filteredCategories = categories.filter(category => {

            const matchesSearch =
                category.name.toLowerCase().includes(searchTerm) ||
                category.description.toLowerCase().includes(searchTerm);

            const matchesStatus =
                statusFilter === "all" ||
                category.status === statusFilter;

            return matchesSearch && matchesStatus;
        });

        if (filteredCategories.length === 0) {
            categoryTableBody.innerHTML = getEmptyRow(
                categories.length === 0
                    ? "No categories added yet."
                    : "No matching categories found."
            );

            return;
        }

        categoryTableBody.innerHTML = filteredCategories.map(category => `

            <tr>
                <td>
                    <strong>${escapeHTML(category.name)}</strong>
                </td>

                <td>${escapeHTML(category.description || "—")}</td>

                <td>0</td>

                <td>
                    <span class="management-status ${category.status}">
                        ${category.status === "active" ? "Active" : "Inactive"}
                    </span>
                </td>

                <td>
                    <div class="management-actions">

                        <button
                            type="button"
                            class="management-action-btn"
                            data-action="edit"
                            data-id="${category.id}"
                            aria-label="Edit category"
                            title="Edit"
                        >
                            <i class="bi bi-pencil"></i>
                        </button>

                        <button
                            type="button"
                            class="management-action-btn"
                            data-action="toggle"
                            data-id="${category.id}"
                            title="Change status"
                        >
                            <i class="bi bi-arrow-repeat"></i>
                        </button>

                        <button
                            type="button"
                            class="management-action-btn delete"
                            data-action="delete"
                            data-id="${category.id}"
                            aria-label="Delete category"
                            title="Delete"
                        >
                            <i class="bi bi-trash"></i>
                        </button>

                    </div>
                </td>
            </tr>

        `).join("");
    }

    // =====================================
    // Brand Rendering
    // =====================================

    function renderBrands() {

        const searchTerm = brandSearch.value.trim().toLowerCase();
        const statusFilter = brandStatusFilter.value;

        const filteredBrands = brands.filter(brand => {

            const matchesSearch =
                brand.name.toLowerCase().includes(searchTerm) ||
                brand.description.toLowerCase().includes(searchTerm);

            const matchesStatus =
                statusFilter === "all" ||
                brand.status === statusFilter;

            return matchesSearch && matchesStatus;
        });

        if (filteredBrands.length === 0) {
            brandTableBody.innerHTML = getEmptyRow(
                brands.length === 0
                    ? "No brands added yet."
                    : "No matching brands found."
            );

            return;
        }

        brandTableBody.innerHTML = filteredBrands.map(brand => `

            <tr>
                <td>
                    <strong>${escapeHTML(brand.name)}</strong>
                </td>

                <td>${escapeHTML(brand.description || "—")}</td>

                <td>0</td>

                <td>
                    <span class="management-status ${brand.status}">
                        ${brand.status === "active" ? "Active" : "Inactive"}
                    </span>
                </td>

                <td>
                    <div class="management-actions">

                        <button
                            type="button"
                            class="management-action-btn"
                            data-action="edit"
                            data-id="${brand.id}"
                            aria-label="Edit brand"
                            title="Edit"
                        >
                            <i class="bi bi-pencil"></i>
                        </button>

                        <button
                            type="button"
                            class="management-action-btn"
                            data-action="toggle"
                            data-id="${brand.id}"
                            title="Change status"
                        >
                            <i class="bi bi-arrow-repeat"></i>
                        </button>

                        <button
                            type="button"
                            class="management-action-btn delete"
                            data-action="delete"
                            data-id="${brand.id}"
                            aria-label="Delete brand"
                            title="Delete"
                        >
                            <i class="bi bi-trash"></i>
                        </button>

                    </div>
                </td>
            </tr>

        `).join("");
    }

    // =====================================
    // Add / Edit Category
    // =====================================

    function saveCategory() {

        const name = prompt("Enter category name:");

        if (name === null) return;

        const cleanName = name.trim();

        if (!cleanName) {
            alert("Category name is required.");
            return;
        }

        const duplicate = categories.some(category =>
            category.name.toLowerCase() === cleanName.toLowerCase() &&
            category.id !== editingCategoryId
        );

        if (duplicate) {
            alert("This category already exists.");
            return;
        }

        const description = prompt("Enter category description:") || "";

        if (editingCategoryId !== null) {

            const category = categories.find(
                item => item.id === editingCategoryId
            );

            if (category) {
                category.name = cleanName;
                category.description = description.trim();
            }

            editingCategoryId = null;

        } else {

            categories.push({
                id: nextCategoryId++,
                name: cleanName,
                description: description.trim(),
                status: "active"
            });
        }

        renderCategories();
        updateCounts();
    }

    // =====================================
    // Add / Edit Brand
    // =====================================

    function saveBrand() {

        const name = prompt("Enter brand name:");

        if (name === null) return;

        const cleanName = name.trim();

        if (!cleanName) {
            alert("Brand name is required.");
            return;
        }

        const duplicate = brands.some(brand =>
            brand.name.toLowerCase() === cleanName.toLowerCase() &&
            brand.id !== editingBrandId
        );

        if (duplicate) {
            alert("This brand already exists.");
            return;
        }

        const description = prompt("Enter brand description:") || "";

        if (editingBrandId !== null) {

            const brand = brands.find(
                item => item.id === editingBrandId
            );

            if (brand) {
                brand.name = cleanName;
                brand.description = description.trim();
            }

            editingBrandId = null;

        } else {

            brands.push({
                id: nextBrandId++,
                name: cleanName,
                description: description.trim(),
                status: "active"
            });
        }

        renderBrands();
        updateCounts();
    }

    addCategoryBtn.addEventListener("click", function () {
        editingCategoryId = null;
        saveCategory();
    });

    addBrandBtn.addEventListener("click", function () {
        editingBrandId = null;
        saveBrand();
    });

    // =====================================
    // Table Actions
    // =====================================

    function handleTableAction(event, items, type) {

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const action = button.dataset.action;
        const id = Number(button.dataset.id);

        const item = items.find(entry => entry.id === id);

        if (!item) return;

        if (action === "edit") {

            if (type === "category") {
                editingCategoryId = id;
                saveCategory();
            } else {
                editingBrandId = id;
                saveBrand();
            }

        } else if (action === "toggle") {

            item.status = item.status === "active" ? "inactive" : "active";

        } else if (action === "delete") {

            const confirmed = confirm(
                `Are you sure you want to delete "${item.name}"?`
            );

            if (!confirmed) return;

            const index = items.findIndex(entry => entry.id === id);

            if (index !== -1) {
                items.splice(index, 1);
            }
        }

        if (type === "category") {
            renderCategories();
        } else {
            renderBrands();
        }

        updateCounts();
    }

    categoryTableBody.addEventListener("click", function (event) {
        handleTableAction(event, categories, "category");
    });

    brandTableBody.addEventListener("click", function (event) {
        handleTableAction(event, brands, "brand");
    });

    // =====================================
    // Search & Filters
    // =====================================

    categorySearch.addEventListener("input", renderCategories);
    brandSearch.addEventListener("input", renderBrands);

    categoryStatusFilter.addEventListener("change", renderCategories);
    brandStatusFilter.addEventListener("change", renderBrands);

    // =====================================
    // Initial Rendering
    // =====================================

    renderCategories();
    renderBrands();
    updateCounts();

    showCategories();

});
