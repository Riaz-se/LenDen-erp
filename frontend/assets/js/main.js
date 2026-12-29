
/* ==========================================
   LenDen ERP - Dashboard Interface
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const app = document.getElementById("app");

    app.innerHTML = `
        <div class="app-layout">

            <!-- Sidebar -->
            <aside class="sidebar" id="sidebar">

                <div class="brand">
                    <img
                        src="assets/images/lenden-logo.png"
                        alt="LenDen Logo"
                        class="brand-logo"
                    >
                </div>

                <div class="workspace">
                    <div class="workspace-icon">
                        <i class="bi bi-buildings"></i>
                    </div>
                    <div>
                        <strong>My Business</strong>
                        <small>Business Workspace</small>
                    </div>
                    <i class="bi bi-chevron-down workspace-arrow"></i>
                </div>

                <div class="nav-section">
                    <span class="nav-label">WORKSPACE</span>

                    <a href="#" class="nav-link-item active">
                        <i class="bi bi-grid-1x2"></i>
                        <span>Dashboard</span>
                    </a>

                    <a href="#" class="nav-link-item">
                        <i class="bi bi-box-seam"></i>
                        <span>Products</span>
                    </a>

                    <a href="#" class="nav-link-item">
                        <i class="bi bi-boxes"></i>
                        <span>Inventory</span>
                    </a>

                    <a href="#" class="nav-link-item">
                        <i class="bi bi-cart3"></i>
                        <span>POS & Sales</span>
                    </a>

                    <a href="#" class="nav-link-item">
                        <i class="bi bi-bag-check"></i>
                        <span>Purchases</span>
                    </a>
                </div>

                <div class="nav-section">
                    <span class="nav-label">MANAGEMENT</span>

                    <a href="#" class="nav-link-item">
                        <i class="bi bi-people"></i>
                        <span>Customers</span>
                    </a>

                    <a href="#" class="nav-link-item">
                        <i class="bi bi-truck"></i>
                        <span>Suppliers</span>
                    </a>

                    <a href="#" class="nav-link-item">
                        <i class="bi bi-wallet2"></i>
                        <span>Accounting</span>
                    </a>

                    <a href="#" class="nav-link-item">
                        <i class="bi bi-bar-chart"></i>
                        <span>Reports</span>
                    </a>
                </div>

                <div class="nav-section">
                    <span class="nav-label">SYSTEM</span>

                    <a href="#" class="nav-link-item">
                        <i class="bi bi-diagram-3"></i>
                        <span>Branches</span>
                    </a>

                    <a href="#" class="nav-link-item">
                        <i class="bi bi-person-badge"></i>
                        <span>Employees</span>
                    </a>

                    <a href="#" class="nav-link-item">
                        <i class="bi bi-gear"></i>
                        <span>Settings</span>
                    </a>
                </div>

                <div class="sidebar-bottom">
                    <div class="help-card">
                        <i class="bi bi-headset"></i>
                        <strong>Need help?</strong>
                        <p>Our support team is here for you.</p>
                        <a href="#">Contact Support <i class="bi bi-arrow-right"></i></a>
                    </div>

                    <div class="profile">
                        <div class="avatar">RI</div>
                        <div class="profile-info">
                            <strong>Business Owner</strong>
                            <small>Administrator</small>
                        </div>
                        <i class="bi bi-three-dots"></i>
                    </div>
                </div>

            </aside>

            <!-- Main Content -->
            <main class="main-content">

                <!-- Topbar -->
                <header class="topbar">

                    <div class="topbar-left">
                        <button class="icon-button mobile-menu" id="menuToggle">
                            <i class="bi bi-list"></i>
                        </button>

                        <div class="breadcrumb">
                            <span>Workspace</span>
                            <i class="bi bi-chevron-right"></i>
                            <strong>Dashboard</strong>
                        </div>
                    </div>

                    <div class="topbar-right">
                        <div class="search-box">
                            <i class="bi bi-search"></i>
                            <input type="text" placeholder="Search anything...">
                            <kbd>Ctrl K</kbd>
                        </div>

                        <button class="icon-button notification-btn" aria-label="Notifications">
                            <i class="bi bi-bell"></i>
                            <span></span>
                        </button>

                        <div class="topbar-divider"></div>

                        <div class="top-profile">
                            <div class="avatar">RI</div>
                            <div>
                                <strong>Business Owner</strong>
                                <small>Owner Account</small>
                            </div>
                            <i class="bi bi-chevron-down"></i>
                        </div>
                    </div>

                </header>

                <!-- Dashboard Body -->
                <div class="dashboard-content">

                    <section class="welcome-section">
                        <div>
                            <span class="welcome-label">BUSINESS OVERVIEW</span>
                            <h1>Good morning, <span>Owner!</span></h1>
                            <p>Here is what's happening with your business today.</p>
                        </div>

                        <div class="welcome-actions">
                            <button class="btn-secondary-custom">
                                <i class="bi bi-download"></i> Export
                            </button>
                            <button class="btn-primary-custom">
                                <i class="bi bi-plus-lg"></i> New Sale
                            </button>
                        </div>
                    </section>

                    <!-- Statistics -->
                    <section class="stats-grid">

                        <div class="stat-card">
                            <div class="stat-top">
                                <span>Total Revenue</span>
                                <div class="stat-icon green-icon">
                                    <i class="bi bi-currency-dollar"></i>
                                </div>
                            </div>
                            <h2>৳ 0.00</h2>
                            <div class="stat-bottom">
                                <span class="stat-neutral">No data yet</span>
                                <span>Today</span>
                            </div>
                        </div>

                        <div class="stat-card">
                            <div class="stat-top">
                                <span>Total Sales</span>
                                <div class="stat-icon blue-icon">
                                    <i class="bi bi-receipt"></i>
                                </div>
                            </div>
                            <h2>0</h2>
                            <div class="stat-bottom">
                                <span class="stat-neutral">No data yet</span>
                                <span>Today</span>
                            </div>
                        </div>

                        <div class="stat-card">
                            <div class="stat-top">
                                <span>Total Products</span>
                                <div class="stat-icon purple-icon">
                                    <i class="bi bi-box-seam"></i>
                                </div>
                            </div>
                            <h2>0</h2>
                            <div class="stat-bottom">
                                <span class="stat-neutral">No products yet</span>
                                <span>All products</span>
                            </div>
                        </div>

                        <div class="stat-card">
                            <div class="stat-top">
                                <span>Low Stock Items</span>
                                <div class="stat-icon orange-icon">
                                    <i class="bi bi-exclamation-triangle"></i>
                                </div>
                            </div>
                            <h2>0</h2>
                            <div class="stat-bottom">
                                <span class="stat-neutral">No alerts yet</span>
                                <span>Inventory</span>
                            </div>
                        </div>

                    </section>

                    <!-- Analytics -->
                    <section class="dashboard-grid">

                        <div class="panel sales-panel">
                            <div class="panel-header">
                                <div>
                                    <h3>Revenue Overview</h3>
                                    <p>Monitor your business performance</p>
                                </div>

                                <select aria-label="Revenue period">
                                    <option>This Week</option>
                                    <option>This Month</option>
                                    <option>This Year</option>
                                </select>
                            </div>

                            <div class="chart-placeholder">
                                <i class="bi bi-bar-chart-line"></i>
                                <strong>Revenue analytics will appear here</strong>
                                <span>Sales data will be displayed after transactions.</span>
                            </div>
                        </div>

                        <div class="panel inventory-panel">
                            <div class="panel-header">
                                <div>
                                    <h3>Inventory Summary</h3>
                                    <p>Current stock overview</p>
                                </div>
                                <i class="bi bi-three-dots"></i>
                            </div>

                            <div class="inventory-empty">
                                <div class="inventory-empty-icon">
                                    <i class="bi bi-box-seam"></i>
                                </div>
                                <strong>No inventory data</strong>
                                <span>Add products to monitor your stock.</span>
                            </div>
                        </div>

                    </section>

                    <!-- Recent Transactions -->
                    <section class="panel transactions-panel">

                        <div class="panel-header">
                            <div>
                                <h3>Recent Transactions</h3>
                                <p>Latest business activities</p>
                            </div>
                            <a href="#">View all <i class="bi bi-arrow-right"></i></a>
                        </div>

                        <div class="empty-table">
                            <i class="bi bi-receipt"></i>
                            <strong>No transactions yet</strong>
                            <span>Your recent sales and purchases will appear here.</span>
                        </div>

                    </section>

                    <footer class="dashboard-footer">
                        <span>© 2026 LenDen. All rights reserved.</span>
                        <span>Smarter Business. Simpler Management.</span>
                    </footer>

                </div>

            </main>

        </div>
    `;

    // Mobile sidebar toggle
    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");

    menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("sidebar-open");
    });

    // Active navigation
    document.querySelectorAll(".nav-link-item").forEach(link => {
        link.addEventListener("click", function (event) {
            event.preventDefault();

            document.querySelectorAll(".nav-link-item")
                .forEach(item => item.classList.remove("active"));

            this.classList.add("active");
        });
    });

});
