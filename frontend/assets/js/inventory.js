
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // Inventory Overview
    // =====================================

    const exportButton = document.querySelector(
        ".inventory-heading-actions .btn-outline-custom"
    );

    // =====================================
    // Export Inventory Report
    // =====================================

    if (exportButton) {

        exportButton.addEventListener("click", function () {

            const rows = [
                ["Inventory Overview Report"],
                ["Product", "Warehouse", "Movement Type", "Quantity", "Date", "Reference"],
                ["Premium Green Tea", "Main Warehouse", "Stock In", "50", "30 Dec 2026", "PO-1024"],
                ["Wireless Headphones", "Retail Store", "Stock Out", "12", "30 Dec 2026", "SALE-2088"],
                ["Classic Leather Wallet", "Main Warehouse", "Transfer", "25", "29 Dec 2026", "TRF-0045"]
            ];

            const csvContent = rows.map(function (row) {
                return row.map(function (value) {
                    return '"' + String(value).replace(/"/g, '""') + '"';
                }).join(",");
            }).join("\n");

            const blob = new Blob(
                [csvContent],
                { type: "text/csv;charset=utf-8;" }
            );

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = "lenden-inventory-report.csv";

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(url);

        });

    }

});
