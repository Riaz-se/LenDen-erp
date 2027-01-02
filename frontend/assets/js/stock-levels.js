
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // Elements
    // =====================================

    const searchInput = document.getElementById("stockSearch");
    const warehouseFilter = document.getElementById("warehouseFilter");
    const statusFilter = document.getElementById("stockStatusFilter");
    const resetButton = document.getElementById("resetStockFilters");
    const exportButton = document.getElementById("exportStockBtn");
    const tableBody = document.getElementById("stockTableBody");
    const emptyState = document.getElementById("stockEmptyState");
    const resultCount = document.getElementById("stockResultCount");

    if (!tableBody) return;

    const stockRows = Array.from(tableBody.querySelectorAll("tr"));

    // =====================================
    // Filter Stock Records
    // =====================================

    function filterStockRecords() {

        const searchValue = searchInput.value.trim().toLowerCase();
        const warehouseValue = warehouseFilter.value;
        const statusValue = statusFilter.value;

        let visibleCount = 0;

        stockRows.forEach(function (row) {

            const rowText = row.textContent.toLowerCase();
            const warehouse = row.dataset.warehouse;
            const status = row.dataset.status;

            const matchesSearch = rowText.includes(searchValue);

            const matchesWarehouse =
                !warehouseValue || warehouse === warehouseValue;

            const matchesStatus =
                !statusValue || status === statusValue;

            const isVisible =
                matchesSearch && matchesWarehouse && matchesStatus;

            row.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }

        });

        // Empty State

        emptyState.hidden = visibleCount !== 0;

        // Result Count

        resultCount.textContent =
            `Showing ${visibleCount} of ${stockRows.length} stock records`;

    }

    // =====================================
    // Search
    // =====================================

    if (searchInput) {
        searchInput.addEventListener("input", filterStockRecords);
    }

    // =====================================
    // Warehouse Filter
    // =====================================

    if (warehouseFilter) {
        warehouseFilter.addEventListener("change", filterStockRecords);
    }

    // =====================================
    // Stock Status Filter
    // =====================================

    if (statusFilter) {
        statusFilter.addEventListener("change", filterStockRecords);
    }

    // =====================================
    // Reset Filters
    // =====================================

    if (resetButton) {

        resetButton.addEventListener("click", function () {

            searchInput.value = "";
            warehouseFilter.value = "";
            statusFilter.value = "";

            filterStockRecords();

        });

    }

    // =====================================
    // Export Stock Records
    // =====================================

    if (exportButton) {

        exportButton.addEventListener("click", function () {

            const rows = [
                [
                    "Product",
                    "SKU",
                    "Warehouse",
                    "Available Stock",
                    "Reserved Stock",
                    "Damaged Stock",
                    "Minimum Stock",
                    "Status"
                ]
            ];

            stockRows.forEach(function (row) {

                if (row.hidden) return;

                const cells = Array.from(row.querySelectorAll("td"));

                const productName =
                    cells[0].querySelector("strong").textContent.trim();

                const sku = cells[1].textContent.trim();
                const warehouse = cells[2].textContent.trim();
                const available = cells[3].textContent.trim();
                const reserved = cells[4].textContent.trim();
                const damaged = cells[5].textContent.trim();
                const minimum = cells[6].textContent.trim();
                const status = cells[7].textContent.trim();

                rows.push([
                    productName,
                    sku,
                    warehouse,
                    available,
                    reserved,
                    damaged,
                    minimum,
                    status
                ]);

            });

            const csvContent = rows.map(function (row) {

                return row.map(function (value) {

                    return '"' +
                        String(value).replace(/"/g, '""') +
                        '"';

                }).join(",");

            }).join("\r\n");

            const blob = new Blob(
                ["\uFEFF" + csvContent],
                { type: "text/csv;charset=utf-8;" }
            );

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;
            link.download = "lenden-stock-levels.csv";

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(url);

        });

    }

    // =====================================
    // Initial State
    // =====================================

    filterStockRecords();

});
