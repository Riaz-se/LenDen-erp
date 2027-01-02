
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // Elements
    // =====================================

    const form = document.getElementById("adjustmentForm");

    const warehouseInput = document.getElementById("adjustmentWarehouse");
    const productInput = document.getElementById("adjustmentProduct");
    const typeInput = document.getElementById("adjustmentType");
    const quantityInput = document.getElementById("adjustmentQuantity");
    const reasonInput = document.getElementById("adjustmentReason");
    const otherReasonGroup = document.getElementById("otherReasonGroup");
    const otherReasonInput = document.getElementById("otherAdjustmentReason");
    const notesInput = document.getElementById("adjustmentNotes");

    const searchInput = document.getElementById("adjustmentSearch");
    const typeFilter = document.getElementById("historyTypeFilter");
    const warehouseFilter = document.getElementById("historyWarehouseFilter");
    const resetFiltersButton = document.getElementById("resetAdjustmentFilters");

    const tableBody = document.getElementById("adjustmentTableBody");
    const emptyState = document.getElementById("adjustmentEmptyState");
    const resultCount = document.getElementById("adjustmentResultCount");

    const exportButton = document.getElementById("exportAdjustmentsBtn");
    const resetButton = document.getElementById("resetAdjustmentBtn");

    const totalAdjustments = document.getElementById("totalAdjustments");
    const increaseCount = document.getElementById("increaseCount");
    const decreaseCount = document.getElementById("decreaseCount");

    if (!form || !tableBody) return;

    // =====================================
    // Initial Data
    // =====================================

    let adjustments = [];

    const initialRows = Array.from(tableBody.querySelectorAll("tr"));

    initialRows.forEach(row => {

        const cells = row.querySelectorAll("td");

        adjustments.push({
            reference: cells[0].textContent.trim(),
            product: cells[1].querySelector("strong").textContent.trim(),
            sku: cells[1].querySelector(".table-subtext").textContent.trim(),
            warehouse: cells[2].textContent.trim(),
            type: row.dataset.type,
            quantity: cells[4].textContent.trim(),
            reason: cells[5].textContent.trim(),
            date: cells[6].textContent.trim(),
            performedBy: cells[7].textContent.trim(),
            notes: ""
        });

    });

    // =====================================
    // Helpers
    // =====================================

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[character];
        });
    }

    function getCurrentDate() {
        return new Intl.DateTimeFormat("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }).format(new Date());
    }

    function getNextReference() {
        return `ADJ-${String(adjustments.length + 1).padStart(4, "0")}`;
    }

    // =====================================
    // Render Adjustment History
    // =====================================

    function renderAdjustments() {

        const searchValue = searchInput.value.trim().toLowerCase();
        const selectedType = typeFilter.value;
        const selectedWarehouse = warehouseFilter.value;

        const filteredAdjustments = adjustments.filter(item => {

            const searchableText = [
                item.reference,
                item.product,
                item.sku,
                item.warehouse,
                item.type,
                item.reason,
                item.performedBy
            ].join(" ").toLowerCase();

            const matchesSearch = searchableText.includes(searchValue);

            const matchesType =
                selectedType === "" || item.type === selectedType;

            const matchesWarehouse =
                selectedWarehouse === "" || item.warehouse === selectedWarehouse;

            return matchesSearch && matchesType && matchesWarehouse;

        });

        tableBody.innerHTML = "";

        filteredAdjustments.forEach(item => {

            const row = document.createElement("tr");

            const isIncrease = item.type === "Increase";

            row.dataset.type = item.type;
            row.dataset.warehouse = item.warehouse;

            row.innerHTML = `
                <td><strong>${escapeHTML(item.reference)}</strong></td>

                <td>
                    <strong>${escapeHTML(item.product)}</strong>
                    <span class="table-subtext">${escapeHTML(item.sku)}</span>
                </td>

                <td>${escapeHTML(item.warehouse)}</td>

                <td>
                    <span class="movement-badge ${isIncrease ? "stock-in" : "stock-out"}">
                        ${isIncrease ? "Increase" : "Decrease"}
                    </span>
                </td>

                <td class="${isIncrease ? "quantity-positive" : "quantity-negative"}">
                    ${escapeHTML(item.quantity)}
                </td>

                <td>${escapeHTML(item.reason)}</td>
                <td>${escapeHTML(item.date)}</td>
                <td>${escapeHTML(item.performedBy)}</td>
            `;

            tableBody.appendChild(row);

        });

        emptyState.hidden = filteredAdjustments.length !== 0;

        resultCount.textContent =
            `Showing ${filteredAdjustments.length} of ${adjustments.length} adjustments`;

        updateSummary();
    }

    // =====================================
    // Update Summary
    // =====================================

    function updateSummary() {

        const total = adjustments.length;

        const increases = adjustments.filter(
            item => item.type === "Increase"
        ).length;

        const decreases = adjustments.filter(
            item => item.type === "Decrease"
        ).length;

        totalAdjustments.textContent = total;
        increaseCount.textContent = increases;
        decreaseCount.textContent = decreases;
    }

    // =====================================
    // Other Reason Field
    // =====================================

    reasonInput.addEventListener("change", function () {

        const isOther = reasonInput.value === "Other";

        otherReasonGroup.hidden = !isOther;
        otherReasonInput.required = isOther;

        if (!isOther) {
            otherReasonInput.value = "";
        }

    });

    // =====================================
    // Save New Adjustment
    // =====================================

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const warehouse = warehouseInput.value;
        const product = productInput.value;
        const type = typeInput.value;
        const quantity = Number(quantityInput.value);
        const reason = reasonInput.value;
        const notes = notesInput.value.trim();

        if (!warehouse || !product || !type || !reason) {
            alert("Please complete all required fields.");
            return;
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            alert("Please enter a valid quantity greater than zero.");
            quantityInput.focus();
            return;
        }

        const finalReason = reason === "Other"
            ? otherReasonInput.value.trim()
            : reason;

        if (reason === "Other" && !finalReason) {
            alert("Please enter the adjustment reason.");
            otherReasonInput.focus();
            return;
        }

        const newAdjustment = {
            reference: getNextReference(),
            product: product,
            sku: "N/A",
            warehouse: warehouse,
            type: type,
            quantity: type === "Increase" ? `+${quantity}` : `-${quantity}`,
            reason: finalReason,
            date: getCurrentDate(),
            performedBy: "Riazul Islam",
            notes: notes
        };

        adjustments.unshift(newAdjustment);

        form.reset();

        otherReasonGroup.hidden = true;
        otherReasonInput.required = false;

        searchInput.value = "";
        typeFilter.value = "";
        warehouseFilter.value = "";

        renderAdjustments();

        alert("Stock adjustment added successfully.");

    });

    // =====================================
    // Search & Filters
    // =====================================

    searchInput.addEventListener("input", renderAdjustments);
    typeFilter.addEventListener("change", renderAdjustments);
    warehouseFilter.addEventListener("change", renderAdjustments);

    resetFiltersButton.addEventListener("click", function () {

        searchInput.value = "";
        typeFilter.value = "";
        warehouseFilter.value = "";

        renderAdjustments();

    });

    // =====================================
    // Reset Form
    // =====================================

    resetButton.addEventListener("click", function () {

        otherReasonGroup.hidden = true;
        otherReasonInput.required = false;

    });

    // =====================================
    // Export CSV
    // =====================================

    exportButton.addEventListener("click", function () {

        const searchValue = searchInput.value.trim().toLowerCase();
        const selectedType = typeFilter.value;
        const selectedWarehouse = warehouseFilter.value;

        const filteredAdjustments = adjustments.filter(item => {

            const searchableText = [
                item.reference,
                item.product,
                item.sku,
                item.warehouse,
                item.type,
                item.reason,
                item.performedBy
            ].join(" ").toLowerCase();

            return (
                searchableText.includes(searchValue) &&
                (selectedType === "" || item.type === selectedType) &&
                (selectedWarehouse === "" || item.warehouse === selectedWarehouse)
            );

        });

        if (filteredAdjustments.length === 0) {
            alert("No adjustment records available to export.");
            return;
        }

        const headers = [
            "Reference",
            "Product",
            "SKU",
            "Warehouse",
            "Adjustment Type",
            "Quantity",
            "Reason",
            "Date",
            "Performed By",
            "Notes"
        ];

        const csvRows = [headers];

        filteredAdjustments.forEach(item => {

            csvRows.push([
                item.reference,
                item.product,
                item.sku,
                item.warehouse,
                item.type,
                item.quantity,
                item.reason,
                item.date,
                item.performedBy,
                item.notes
            ]);

        });

        const csvContent = csvRows
            .map(row =>
                row.map(value =>
                    `"${String(value).replace(/"/g, '""')}"`
                ).join(",")
            )
            .join("\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "lenden-stock-adjustments.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);

    });

    // =====================================
    // Initial Setup
    // =====================================

    renderAdjustments();

});
