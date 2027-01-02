document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // Elements
    // =====================================

    const searchInput = document.getElementById("warehouseSearch");
    const statusFilter = document.getElementById("warehouseStatusFilter");
    const tableBody = document.getElementById("warehouseTableBody");
    const emptyState = document.getElementById("warehouseEmptyState");
    const resultCount = document.getElementById("warehouseResultCount");

    const addWarehouseBtn = document.getElementById("addWarehouseBtn");

    const addWarehouseForm = document.getElementById("addWarehouseForm");
    const modalElement = document.getElementById("addWarehouseModal");

    const deleteModalElement = document.getElementById("deleteWarehouseModal");
    const deleteMessage = document.getElementById("deleteWarehouseMessage");
    const confirmDeleteBtn = document.getElementById("confirmDeleteWarehouseBtn");

    const warehouseNameInput = document.getElementById("warehouseName");
    const warehouseCodeInput = document.getElementById("warehouseCode");
    const warehouseBranchInput = document.getElementById("warehouseBranch");
    const warehouseAddressInput = document.getElementById("warehouseAddress");
    const warehouseStatusInput = document.getElementById("warehouseStatus");

    const modalTitle = document.getElementById("addWarehouseModalLabel");
    const modalSubtitle = document.getElementById("warehouseModalSubtitle");
    const submitText = document.getElementById("warehouseSubmitText");
    const submitIcon = document.getElementById("warehouseSubmitIcon");

    const totalWarehouses = document.getElementById("totalWarehouses");
    const activeWarehouses = document.getElementById("activeWarehouses");
    const branchCount = document.getElementById("branchCount");

    if (!tableBody || !addWarehouseForm || !modalElement) return;

    // =====================================
    // Bootstrap Modals
    // =====================================

    const warehouseModal =
        bootstrap.Modal.getOrCreateInstance(modalElement);

    const deleteModal =
        bootstrap.Modal.getOrCreateInstance(deleteModalElement);

    // =====================================
    // State
    // =====================================

    let rows = Array.from(tableBody.querySelectorAll("tr"));

    let editingRow = null;
    let deletingRow = null;

    // =====================================
    // Get Row Information
    // =====================================

    function getWarehouseInfo(row) {

        const name = row.querySelector(".warehouse-name strong")?.textContent.trim() || "";

        const code = row.querySelector(".warehouse-code")?.textContent.trim() || "";

        const status = row.dataset.status;

        return {
            name,
            code,
            address: row.cells[1]?.textContent.trim() || "",
            branch: row.cells[2]?.textContent.trim() || "",
            products: row.cells[3]?.textContent.trim() || "0",
            status
        };
    }

    // =====================================
    // Filter Warehouses
    // =====================================

    function filterWarehouses() {

        const searchValue = searchInput.value.trim().toLowerCase();
        const selectedStatus = statusFilter.value;

        let visibleCount = 0;

        rows.forEach(function (row) {

            const rowText = row.textContent.toLowerCase();

            const matchesSearch = rowText.includes(searchValue);

            const matchesStatus =
                selectedStatus === "all" ||
                row.dataset.status === selectedStatus;

            const isVisible = matchesSearch && matchesStatus;

            row.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }

        });

        emptyState.hidden = visibleCount !== 0;

        resultCount.textContent =
            `Showing ${visibleCount} of ${rows.length} warehouses`;
    }

    searchInput.addEventListener("input", filterWarehouses);
    statusFilter.addEventListener("change", filterWarehouses);

    // =====================================
    // Update Summary
    // =====================================

    function updateSummary() {

        const total = rows.length;

        const active = rows.filter(function (row) {
            return row.dataset.status === "active";
        }).length;

        const branches = new Set(
            rows.map(function (row) {
                return row.cells[2]?.textContent.trim();
            }).filter(Boolean)
        ).size;

        totalWarehouses.textContent = total;
        activeWarehouses.textContent = active;
        branchCount.textContent = branches;
    }

    // =====================================
    // Create Warehouse Action Menu
    // =====================================

    function createActionCell(name) {

        const cell = document.createElement("td");

        const dropdown = document.createElement("div");
        dropdown.className = "dropdown";

        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "warehouse-action-btn";
        toggle.setAttribute("data-bs-toggle", "dropdown");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", `Actions for ${name}`);
        toggle.innerHTML = '<i class="bi bi-three-dots"></i>';

        const menu = document.createElement("ul");
        menu.className = "dropdown-menu dropdown-menu-end warehouse-action-menu";

        const editItem = document.createElement("li");

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "dropdown-item edit-warehouse-btn";
        editButton.innerHTML = '<i class="bi bi-pencil"></i> Edit';

        editItem.appendChild(editButton);

        const deleteItem = document.createElement("li");

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "dropdown-item text-danger delete-warehouse-btn";
        deleteButton.innerHTML = '<i class="bi bi-trash"></i> Delete';

        deleteItem.appendChild(deleteButton);

        menu.appendChild(editItem);
        menu.appendChild(deleteItem);

        dropdown.appendChild(toggle);
        dropdown.appendChild(menu);

        cell.appendChild(dropdown);

        return cell;
    }

    // =====================================
    // Create Warehouse Row
    // =====================================

    function createWarehouseRow(data) {

        const row = document.createElement("tr");

        row.dataset.status = data.status;

        // Warehouse information

        const warehouseCell = document.createElement("td");

        const warehouseInfo = document.createElement("div");
        warehouseInfo.className = "warehouse-name";

        const warehouseIcon = document.createElement("div");
        warehouseIcon.className = "warehouse-icon";
        warehouseIcon.innerHTML = '<i class="bi bi-house-door"></i>';

        const warehouseDetails = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = data.name;

        const code = document.createElement("span");
        code.className = "warehouse-code";
        code.textContent = data.code;

        warehouseDetails.appendChild(name);
        warehouseDetails.appendChild(code);

        warehouseInfo.appendChild(warehouseIcon);
        warehouseInfo.appendChild(warehouseDetails);

        warehouseCell.appendChild(warehouseInfo);

        row.appendChild(warehouseCell);

        // Address

        const addressCell = document.createElement("td");
        addressCell.textContent = data.address;
        row.appendChild(addressCell);

        // Branch

        const branchCell = document.createElement("td");
        branchCell.textContent = data.branch;
        row.appendChild(branchCell);

        // Products

        const productsCell = document.createElement("td");
        productsCell.textContent = data.products || "0";
        row.appendChild(productsCell);

        // Status

        const statusCell = document.createElement("td");

        const statusBadge = document.createElement("span");

        statusBadge.className =
            data.status === "active"
                ? "warehouse-status active"
                : "warehouse-status inactive";

        statusBadge.textContent =
            data.status === "active" ? "Active" : "Inactive";

        statusCell.appendChild(statusBadge);

        row.appendChild(statusCell);

        // Action

        row.appendChild(createActionCell(data.name));

        return row;
    }

    // =====================================
    // Reset Form
    // =====================================

    function resetWarehouseForm() {

        addWarehouseForm.reset();

        warehouseCodeInput.setCustomValidity("");

        editingRow = null;

        modalTitle.textContent = "Add Warehouse";
        modalSubtitle.textContent = "Enter your new warehouse information.";

        submitText.textContent = "Add Warehouse";
        submitIcon.className = "bi bi-plus-lg";
    }

    // =====================================
    // Open Add Modal
    // =====================================

    addWarehouseBtn.addEventListener("click", function () {

        resetWarehouseForm();

        warehouseModal.show();

    });

    // =====================================
    // Duplicate Code Validation
    // =====================================

    warehouseCodeInput.addEventListener("input", function () {
        warehouseCodeInput.setCustomValidity("");
    });

    function isDuplicateCode(code) {

        return rows.some(function (row) {

            if (row === editingRow) {
                return false;
            }

            const existingCode =
                row.querySelector(".warehouse-code")?.textContent.trim().toLowerCase();

            return existingCode === code.toLowerCase();

        });
    }

    // =====================================
    // Add / Edit Form Submit
    // =====================================

    addWarehouseForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const data = {
            name: warehouseNameInput.value.trim(),
            code: warehouseCodeInput.value.trim().toUpperCase(),
            branch: warehouseBranchInput.value,
            address: warehouseAddressInput.value.trim(),
            status: warehouseStatusInput.value,
            products: editingRow ? getWarehouseInfo(editingRow).products : "0"
        };

        if (!data.name || !data.code || !data.branch || !data.address) {
            addWarehouseForm.reportValidity();
            return;
        }

        if (isDuplicateCode(data.code)) {

            warehouseCodeInput.setCustomValidity(
                "This warehouse code already exists."
            );

            warehouseCodeInput.reportValidity();

            return;
        }

        if (editingRow) {

            // Update existing warehouse

            const updatedRow = createWarehouseRow(data);

            editingRow.replaceWith(updatedRow);

            rows = rows.map(function (row) {
                return row === editingRow ? updatedRow : row;
            });

        } else {

            // Add new warehouse

            const newRow = createWarehouseRow(data);

            tableBody.appendChild(newRow);

            rows.push(newRow);

        }

        searchInput.value = "";
        statusFilter.value = "all";

        filterWarehouses();
        updateSummary();

        resetWarehouseForm();

        warehouseModal.hide();

    });

    // =====================================
    // Edit Warehouse
    // =====================================

    tableBody.addEventListener("click", function (event) {

        const editButton = event.target.closest(".edit-warehouse-btn");

        if (!editButton) return;

        const row = editButton.closest("tr");

        if (!row) return;

        editingRow = row;

        const data = getWarehouseInfo(row);

        warehouseNameInput.value = data.name;
        warehouseCodeInput.value = data.code;
        warehouseBranchInput.value = data.branch;
        warehouseAddressInput.value = data.address;
        warehouseStatusInput.value = data.status;

        warehouseCodeInput.setCustomValidity("");

        modalTitle.textContent = "Edit Warehouse";

        modalSubtitle.textContent =
            "Update your warehouse information.";

        submitText.textContent = "Save Changes";
        submitIcon.className = "bi bi-check-lg";

        warehouseModal.show();

    });

    // =====================================
    // Open Delete Confirmation
    // =====================================

    tableBody.addEventListener("click", function (event) {

        const deleteButton = event.target.closest(".delete-warehouse-btn");

        if (!deleteButton) return;

        deletingRow = deleteButton.closest("tr");

        if (!deletingRow) return;

        const data = getWarehouseInfo(deletingRow);

        deleteMessage.textContent =
            `Are you sure you want to delete "${data.name}" (${data.code})?`;

        deleteModal.show();

    });

    // =====================================
    // Confirm Delete
    // =====================================

    confirmDeleteBtn.addEventListener("click", function () {

        if (!deletingRow) return;

        deletingRow.remove();

        rows = rows.filter(function (row) {
            return row !== deletingRow;
        });

        deletingRow = null;

        filterWarehouses();
        updateSummary();

        deleteModal.hide();

    });

    // =====================================
    // Modal Reset
    // =====================================

    modalElement.addEventListener("hidden.bs.modal", function () {
        resetWarehouseForm();
    });

    deleteModalElement.addEventListener("hidden.bs.modal", function () {
        deletingRow = null;
    });

    // =====================================
    // Initial Setup
    // =====================================

    filterWarehouses();
    updateSummary();

});