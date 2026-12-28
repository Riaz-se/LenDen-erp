
# LenDen ERP
# Feature Specification

**Project Name:** LenDen ERP  
**Document Name:** Feature Specification  
**Version:** 1.0  
**Status:** Initial Draft  
**Last Updated:** 28 December 2026

---

## 1. Introduction

### 1.1 Purpose

This document defines the major features and capabilities of the LenDen ERP platform.

It describes the features of each business module, their sub-features, user actions, and expected system behavior.

### 1.2 Product Overview

LenDen is a multi-tenant SaaS-based ERP and POS management platform designed for retail and wholesale businesses.

The platform helps businesses manage products, inventory, sales, purchases, customers, suppliers, employees, branches, accounting, and business reports from a centralized system.

### 1.3 Target Users

- Platform Super Admin
- Business Owner
- Business Admin
- Branch Manager
- Salesperson / Cashier
- Inventory Manager
- Purchase Manager
- Accountant
- General Staff

---

# 2. Platform Administration

## 2.1 Platform Dashboard

Features:

- View total registered companies.
- View active and inactive companies.
- View trial and paid subscriptions.
- Monitor platform activity.
- View subscription revenue statistics.
- View platform-level reports.

## 2.2 Company Management

Features:

- View registered companies.
- View company details.
- Activate or suspend a company.
- Manage company subscription status.
- Monitor company activity.
- Manage company account status.

## 2.3 Subscription Plan Management

Features:

- Create subscription plans.
- Update plan information.
- Define monthly and yearly pricing.
- Configure feature availability.
- Define usage limits.
- Activate or deactivate plans.

## 2.4 Platform User Management

Features:

- View platform users.
- Manage platform administrator accounts.
- Assign platform-level permissions.
- Monitor administrative activities.

---

# 3. Authentication & User Management

## 3.1 Business Registration

Features:

- Business owner registration.
- Email verification.
- Secure password creation.
- Company information submission.
- First branch creation.
- Automatic 14-day free trial activation.

## 3.2 Login & Logout

Features:

- Email and password login.
- Secure logout.
- Session management.
- Login validation.
- Account status verification.

## 3.3 Password Management

Features:

- Forgot password.
- Password reset through email.
- Change password.
- Password validation.

## 3.4 Employee Invitations

Features:

- Invite employees.
- Assign employee roles.
- Assign branch access.
- Activate or deactivate employee accounts.

## 3.5 User Profile

Features:

- View profile.
- Update personal information.
- Change profile image.
- Update account password.

---

# 4. Dashboard & Analytics

## 4.1 Business Dashboard

Features:

- Total sales overview.
- Total purchase overview.
- Total products.
- Total customers.
- Total suppliers.
- Total stock value.
- Total expenses.
- Net profit overview.

## 4.2 Sales Analytics

Features:

- Daily sales.
- Weekly sales.
- Monthly sales.
- Yearly sales.
- Sales trend charts.
- Sales comparison.

## 4.3 Inventory Analytics

Features:

- Total stock overview.
- Low-stock products.
- Out-of-stock products.
- Stock value.
- Stock movement summary.

## 4.4 Financial Analytics

Features:

- Revenue overview.
- Expense overview.
- Profit and loss summary.
- Outstanding customer balances.
- Outstanding supplier balances.

## 4.5 Branch Analytics

Features:

- Branch-wise sales.
- Branch-wise inventory.
- Branch performance comparison.

---

# 5. Product Management

## 5.1 Product Creation

Features:

- Add new products.
- Product name.
- SKU.
- Barcode.
- Product category.
- Brand.
- Unit of measurement.
- Purchase price.
- Selling price.
- Wholesale price.
- Product description.
- Product image.

## 5.2 Product Management

Features:

- View product list.
- Search products.
- Filter products.
- Update product information.
- Activate or deactivate products.
- Archive products when appropriate.

## 5.3 Product Categories

Features:

- Create categories.
- Update categories.
- Delete unused categories.
- Organize products by category.

## 5.4 Product Pricing

Features:

- Set purchase price.
- Set retail selling price.
- Set wholesale selling price.
- Update product prices.
- Support configurable tax and discount rules.

## 5.5 Product Variants

Future-ready capabilities:

- Product size.
- Product color.
- Product attributes.
- Variant-specific SKU and barcode.

---

# 6. POS & Sales Management

## 6.1 POS Interface

Features:

- Search products.
- Scan product barcodes.
- Add products to cart.
- Update product quantities.
- Remove products from cart.
- View cart subtotal.
- Calculate discounts and taxes.
- Calculate payable amount.

## 6.2 Customer Selection

Features:

- Select existing customer.
- Create new customer.
- Support walk-in customers.
- View customer balance.

## 6.3 Checkout

Features:

- Cash payment.
- Other configured payment methods.
- Split payment support as a planned capability.
- Record payment amount.
- Calculate change.
- Complete sales transaction.

## 6.4 Sales Management

Features:

- View sales history.
- Search sales.
- Filter sales by date.
- View sale details.
- Track payment status.
- Manage returns according to permission rules.

## 6.5 Invoice Management

Features:

- Generate sales invoice.
- Print invoice.
- Download PDF invoice.
- View invoice history.

## 6.6 Sales Returns

Features:

- Create sales return.
- Select returned products.
- Record return quantities.
- Calculate refund amount.
- Update inventory where applicable.
- Maintain return history.

---

# 7. Inventory Management

## 7.1 Stock Management

Features:

- View current stock.
- View branch-wise stock.
- Monitor low-stock products.
- Monitor out-of-stock products.
- Adjust stock with authorized permissions.

## 7.2 Stock Movements

Features:

- Record stock increases.
- Record stock decreases.
- Track stock adjustments.
- Track sales-related stock movements.
- Track purchase-related stock movements.
- Maintain stock movement history.

## 7.3 Warehouse Management

Features:

- Create warehouses.
- Update warehouse information.
- Assign warehouses to branches.
- Manage warehouse status.

## 7.4 Stock Transfer

Features:

- Transfer stock between branches or warehouses.
- Record transfer quantities.
- Track transfer status.
- Confirm received stock.
- Maintain transfer history.

## 7.5 Stock Alerts

Features:

- Configure minimum stock levels.
- Generate low-stock alerts.
- Generate out-of-stock alerts.

---

# 8. Purchase Management

## 8.1 Purchase Creation

Features:

- Create purchase orders.
- Select suppliers.
- Add products.
- Set purchase quantities.
- Set purchase prices.
- Calculate purchase totals.

## 8.2 Purchase Management

Features:

- View purchase history.
- Search purchases.
- Filter purchases.
- View purchase details.
- Update draft purchase orders.
- Track purchase status.

## 8.3 Purchase Receiving

Features:

- Receive purchased products.
- Record received quantities.
- Update inventory.
- Maintain purchase receiving history.

## 8.4 Purchase Payments

Features:

- Record supplier payments.
- Track paid amounts.
- Track outstanding amounts.
- View payment history.

## 8.5 Purchase Returns

Features:

- Create purchase returns.
- Record returned products.
- Update stock.
- Calculate return amounts.
- Maintain return history.

---

# 9. Customer Management

## 9.1 Customer Creation

Features:

- Add customers.
- Customer name.
- Phone number.
- Email address.
- Address.
- Customer notes.

## 9.2 Customer Management

Features:

- View customer list.
- Search customers.
- Update customer information.
- Activate or deactivate customers.

## 9.3 Customer Transactions

Features:

- View sales history.
- View payment history.
- View outstanding balances.
- View customer statements.

## 9.4 Customer Credit Management

Features:

- Record credit sales.
- Record customer payments.
- Track outstanding balances.
- Monitor overdue balances.

---

# 10. Supplier Management

## 10.1 Supplier Creation

Features:

- Add suppliers.
- Supplier name.
- Contact person.
- Phone number.
- Email address.
- Address.
- Supplier notes.

## 10.2 Supplier Management

Features:

- View supplier list.
- Search suppliers.
- Update supplier information.
- Activate or deactivate suppliers.

## 10.3 Supplier Transactions

Features:

- View purchase history.
- View payment history.
- View outstanding balances.
- View supplier statements.

---

# 11. Accounting & Expense Management

## 11.1 Expense Categories

Features:

- Create expense categories.
- Update expense categories.
- Organize business expenses.

## 11.2 Expense Management

Features:

- Record expenses.
- Select expense category.
- Record expense amount.
- Select payment method.
- Add description.
- Attach supporting documents.
- View expense history.

## 11.3 Income Management

Features:

- Record additional business income.
- Categorize income.
- View income history.

## 11.4 Financial Summary

Features:

- Total income.
- Total expenses.
- Sales revenue.
- Purchase cost.
- Profit and loss summary.

## 11.5 Cash Management

Features:

- Track cash transactions.
- Monitor cash balances.
- View cash flow summary.

---

# 12. Employee Management

## 12.1 Employee Creation

Features:

- Add employees.
- Employee name.
- Contact information.
- Employee ID.
- Designation.
- Joining date.
- Assigned branch.

## 12.2 Employee Management

Features:

- View employee list.
- Search employees.
- Update employee details.
- Activate or deactivate employees.

## 12.3 Role & Permission Assignment

Features:

- Assign predefined roles.
- Configure authorized permissions.
- Assign branch access.
- Update employee access.

## 12.4 Employee Activity

Features:

- Track important employee activities.
- View authorized activity history.
- Maintain audit records.

---

# 13. Branch Management

## 13.1 Branch Creation

Features:

- Create new branches.
- Branch name.
- Branch address.
- Contact information.
- Branch manager assignment.

## 13.2 Branch Management

Features:

- View branch list.
- Update branch information.
- Activate or deactivate branches.
- View branch details.

## 13.3 Branch Operations

Features:

- Manage branch inventory.
- Monitor branch sales.
- Manage branch employees.
- View branch reports.

## 13.4 Inter-Branch Operations

Features:

- Transfer stock between branches.
- Track stock transfers.
- Monitor branch-wise performance.

---

# 14. Reports & Analytics

## 14.1 Sales Reports

Features:

- Daily sales report.
- Weekly sales report.
- Monthly sales report.
- Yearly sales report.
- Product-wise sales report.
- Branch-wise sales report.

## 14.2 Purchase Reports

Features:

- Purchase history report.
- Supplier-wise purchase report.
- Purchase payment report.

## 14.3 Inventory Reports

Features:

- Current stock report.
- Low-stock report.
- Stock movement report.
- Stock valuation report.
- Branch-wise inventory report.

## 14.4 Financial Reports

Features:

- Income report.
- Expense report.
- Profit and loss report.
- Cash flow report.
- Outstanding balance report.

## 14.5 Customer & Supplier Reports

Features:

- Customer transaction report.
- Customer due report.
- Supplier transaction report.
- Supplier due report.

## 14.6 Report Export

Features:

- Export reports to PDF.
- Export reports to Excel.
- Print reports.

---

# 15. Subscription Management

## 15.1 Free Trial

Features:

- Activate a 14-day free trial after successful onboarding.
- Display trial start date.
- Display trial expiry date.
- Show remaining trial days.

## 15.2 Subscription Plans

Features:

- View available plans.
- View plan pricing.
- View plan features.
- Compare subscription plans.

## 15.3 Subscription Purchase

Features:

- Select monthly subscription.
- Select yearly subscription.
- Record subscription payment.
- Activate subscription after successful payment verification.

## 15.4 Subscription Management

Features:

- View current subscription.
- View subscription history.
- View payment history.
- Track expiry date.
- Renew subscription.

## 15.5 Subscription Expiry

Features:

- Notify users before expiry.
- Restrict access according to subscription status.
- Allow subscription renewal.
- Support account reactivation.

---

# 16. Notifications & Settings

## 16.1 Notifications

Features:

- Low-stock notifications.
- Sales notifications.
- Purchase notifications.
- Subscription notifications.
- Important system alerts.

## 16.2 Company Settings

Features:

- Update company information.
- Upload company logo.
- Configure business information.
- Configure invoice information.

## 16.3 Branch Settings

Features:

- Update branch information.
- Configure branch details.
- Manage branch-specific settings.

## 16.4 System Preferences

Features:

- Currency configuration.
- Date format configuration.
- Tax configuration.
- Invoice numbering configuration.

---

# 17. Global Platform Features

The following capabilities apply across relevant modules:

- Multi-tenant data isolation.
- Role-based access control.
- Branch-level permissions.
- Search, filtering, and pagination.
- Form validation.
- Audit logging.
- Secure authentication.
- PDF document generation.
- Data export.
- Responsive user interface.
- Error handling.
- Notification management.

---

# 18. MVP Feature Prioritization

The initial product development will prioritize the following features.

| Priority | Features |
|---|---|
| P0 - Critical | Tenant Registration, Authentication, Tenant Isolation, User Roles |
| P0 - Critical | Product Management, Inventory Management |
| P0 - Critical | POS, Sales, Checkout, Invoice |
| P0 - Critical | Purchase and Supplier Management |
| P1 - High | Customer Management, Branch Management |
| P1 - High | Employee Management, Expense Management |
| P1 - High | Dashboard and Essential Reports |
| P1 - High | Subscription Management |
| P2 - Medium | Advanced Analytics, Stock Transfer Enhancements |
| P2 - Medium | Advanced Accounting and Automation |
| P3 - Future | Mobile Applications, Advanced Integrations |

---

# 19. Feature Development Principles

1. All company business data must remain tenant-isolated.
2. All important operations must respect role-based permissions.
3. Inventory changes must maintain stock movement history.
4. Financial transactions must maintain accurate records.
5. Critical operations must prevent accidental duplicate submissions.
6. Modules should be designed for future expansion.
7. Features must be tested before production release.
8. User interfaces must remain consistent across modules.

---

# 20. Document Status

| Item | Details |
|---|---|
| Document | Feature Specification |
| Project | LenDen ERP |
| Version | 1.0 |
| Status | Initial Draft |
| Owner | LenDen ERP Project Team |
| Last Updated | 28 December 2026 |

---

**End of Document**
