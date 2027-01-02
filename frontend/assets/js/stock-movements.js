
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // Elements
    // =====================================

    const searchInput = document.getElementById("movementSearch");
    const typeFilter = document.getElementById("movementTypeFilter");
    const warehouseFilter = document.getElementById("movementWarehouseFilter");
    const resetButton = document.getElementById("resetMovementFilters");

    const tableBody = document.getElementById("movementTableBody");
    const emptyState = document.getElementById("movementEmptyState");
    const resultCount = document.getElementById("movementResultCount");

    const exportButton = document.getElementById("exportMovementsBtn");

    const totalMovements = document.getElementById("totalMovements");
    const stockInCount = document.getElementById("stockInCount");
    const stockOutCount = document.getElementById("stockOutCount");
    const stockTransferCount = document.getElementById("stockTransferCount");

    if (!tableBody) return;

    // =====================================
    // Movement Data
    // =====================================

    const rows = Array.from(tableBody.querySelectorAll("tr"));

    // =====================================
    // Filter Movements
    // =====================================

    function filterMovements() {

        const searchValue = searchInput.value.trim().toLowerCase();
        const selectedType = typeFilter.value;
        const selectedWarehouse = warehouseFilter.value;

        let visibleCount = 0;

        rows.forEach(function (row) {

            const rowText = row.textContent.toLowerCase();

            const matchesSearch = rowText.includes(searchValue);

            const matchesType =
                selectedType === "" ||
                row.dataset.type === selectedType;

            const matchesWarehouse =
                selectedWarehouse === "" ||
                row.dataset.warehouse === selectedWarehouse;

            const isVisible =
                matchesSearch && matchesType && matchesWarehouse;

            row.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }

        });

        emptyState.hidden = visibleCount !== 0;

        resultCount.textContent =
            `Showing ${visibleCount} of ${rows.length} movements`;
    }

    // =====================================
    // Update Summary
    // =====================================

    function updateSummary() {

        const total = rows.length;

        const stockIn = rows.filter(function (row) {
            return row.dataset.type === "Stock In";
        }).length;

        const stockOut = rows.filter(function (row) {
            return row.dataset.type === "Stock Out";
        }).length;

        const transfers = rows.filter(function (row) {
            return row.dataset.type === "Transfer";
        }).length;

        totalMovements.textContent = total;
        stockInCount.textContent = stockIn;
        stockOutCount.textContent = stockOut;
        stockTransferCount.textContent = transfers;
    }

    // =====================================
    // Filter Events
    // =====================================

    searchInput.addEventListener("input", filterMovements);

    typeFilter.addEventListener("change", filterMovements);

    warehouseFilter.addEventListener("change", filterMovements);

    // =====================================
    // Reset Filters
    // =====================================

    resetButton.addEventListener("click", function () {

        searchInput.value = "";
        typeFilter.value = "";
        warehouseFilter.value = "";

        filterMovements();
    });

    // =====================================
    // Export CSV
    // =====================================

    exportButton.addEventListener("click", function () {

        const headers = [
            "Reference",
            "Product",
            "SKU",
            "Movement Type",
            "Warehouse",
            "Quantity",
            "Date",
            "Performed By"
        ];

        const csvRows = [headers];

        rows.forEach(function (row) {

            if (row.hidden) return;

            const cells = row.querySelectorAll("td");

            const reference =
                cells[0].textContent.trim();

            const product =
                cells[1].querySelector("strong").textContent.trim();

            const sku =
                cells[1].querySelector("span").textContent.trim();

            const type =
                cells[2].textContent.trim();

            const warehouse =
                cells[3].textContent.trim();

            const quantity =
                cells[4].textContent.trim();

            const date =
                cells[5].textContent.trim();

            const performedBy =
                cells[6].textContent.trim();

            csvRows.push([
                reference,
                product,
                sku,
                type,
                warehouse,
                quantity,
                date,
                performedBy
            ]);

        });

        const csvContent = csvRows.map(function (row) {

            return row.map(function (value) {

                return `"${String(value).replace(/"/g, '""')}"`;

            }).join(",");

        }).join("\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "lenden-stock-movements.csv";

        document.body.appendChild(link);

        link.click();

        link.remove();

        URL.revokeObjectURL(url);

    });

    // =====================================
    // Initial Setup
    // =====================================

    filterMovements();
    updateSummary();

});
