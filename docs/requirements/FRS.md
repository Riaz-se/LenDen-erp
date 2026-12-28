
# LenDen — Functional Requirements Specification (FRS)

**Project Name:** LenDen  
**Product Type:** Enterprise Inventory & POS Management System  
**Tagline:** Smarter Business. Simpler Management.  
**Document Version:** 2.0  
**Status:** Draft — Pending Final Requirements Approval  
**Last Updated:** 28 December 2026

---

## 1. Introduction

### 1.1 Purpose

This document defines the functional requirements of LenDen ERP.

It describes the system features, user interactions, business operations, and expected behavior of each module.

It will serve as the primary functional reference for UI/UX design, database design, backend development, testing, and deployment.

### 1.2 Product Scope

LenDen is a Multi-Tenant SaaS ERP and POS platform designed initially for retail and wholesale businesses.

The platform will provide:

- Business and branch management
- Product and inventory management
- Warehouse management
- Point of Sale (POS)
- Sales and purchase management
- Customer and supplier management
- Basic accounting and expense management
- Employee and permission management
- Reports and analytics
- Subscription management

### 1.3 System Architecture

The platform will use a Multi-Tenant architecture.

**Database Architecture:** Shared Database + Shared Schema.

All tenant-specific records must be associated with a `company_id`.

The backend must enforce tenant isolation across all business modules and API endpoints.

PostgreSQL Row-Level Security (RLS) may be used as an additional security layer.

---

## 2. Authentication & User Management

### FR-AUTH-001: Business Registration

The system shall allow a new business owner to register an account.

### FR-AUTH-002: Email Verification

The system shall provide email verification before account activation.

### FR-AUTH-003: Login

The system shall allow registered users to log in securely.

### FR-AUTH-004: Logout

The system shall allow users to log out securely.

### FR-AUTH-005: Password Reset

The system shall provide a secure password reset process.

### FR-AUTH-006: User Profile

Users shall be able to view and update permitted profile information.

### FR-AUTH-007: Employee Invitation

Business Owners and authorized administrators shall be able to invite employees.

### FR-AUTH-008: Role Assignment

Authorized users shall be able to assign roles and permissions to employees.

### FR-AUTH-009: User Deactivation

Authorized administrators shall be able to deactivate employee accounts.

### FR-AUTH-010: Authentication Security

The system shall protect authentication endpoints and sensitive user information.

---

## 3. Company & Tenant Management

### FR-TENANT-001: Company Creation

The system shall allow a verified Business Owner to create a company.

### FR-TENANT-002: Company Information

The system shall allow authorized users to manage company information.

### FR-TENANT-003: Tenant Isolation

The system shall ensure that each company can only access its authorized business data.

### FR-TENANT-004: Company Identification

Every tenant-specific record shall be associated with the appropriate `company_id`.

### FR-TENANT-005: Company Settings

Business Owners and authorized administrators shall be able to manage company-level settings.

### FR-TENANT-006: Company Suspension

Platform Super Admin shall be able to suspend or reactivate a company according to platform policies.

### FR-TENANT-007: Data Protection

The system shall prevent unauthorized cross-company access through URLs, API requests, or record identifiers.

---

## 4. Branch & Warehouse Management

### FR-BRANCH-001: Branch Creation

Authorized users shall be able to create branches within their company.

### FR-BRANCH-002: Branch Information

The system shall store branch name, address, contact details, and operational information.

### FR-BRANCH-003: Branch Assignment

Employees shall be assignable to authorized branches.

### FR-BRANCH-004: Branch-Level Access

The system shall restrict users to their assigned branches according to their permissions.

### FR-WH-001: Warehouse Creation

Authorized users shall be able to create multiple warehouses within a branch.

### FR-WH-002: Warehouse Information

The system shall store warehouse name, branch, address, and status.

### FR-WH-003: Warehouse-Level Inventory

The system shall maintain separate stock records for each product in each warehouse.

### FR-WH-004: Warehouse Selection

Authorized users shall be able to select the relevant warehouse during stock-related operations.

### FR-WH-005: Warehouse Status

Inactive warehouses shall not accept new stock operations unless explicitly permitted.

---

## 5. Dashboard & Analytics

### FR-DASH-001: Dashboard Overview

The system shall provide an overview of important business information.

### FR-DASH-002: Sales Summary

The dashboard shall display relevant sales summaries.

### FR-DASH-003: Purchase Summary

The dashboard shall display purchase summaries.

### FR-DASH-004: Inventory Summary

The dashboard shall display total and low-stock information.

### FR-DASH-005: Financial Summary

The dashboard shall display relevant income, expense, cash, and due summaries.

### FR-DASH-006: Branch Summary

Authorized users shall be able to view branch-level performance.

### FR-DASH-007: Date Filters

The dashboard shall support relevant date filters.

### FR-DASH-008: Permission-Based Dashboard

Dashboard information shall respect company, branch, and user permissions.

---

## 6. Product Management

### FR-PROD-001: Product Creation

Authorized users shall be able to create products.

### FR-PROD-002: Product Information

Products shall support:

- Product name
- SKU
- Barcode
- Category
- Brand
- Unit
- Purchase price
- Selling price
- Description
- Product image
- Status

### FR-PROD-003: Product Update

Authorized users shall be able to update product information.

### FR-PROD-004: Product Search

Users shall be able to search products by name, SKU, or barcode.

### FR-PROD-005: Product Categories

The system shall support product category management.

### FR-PROD-006: Product Brands

The system shall support brand management.

### FR-PROD-007: Product Variations

The system should support product variations where applicable.

### FR-PROD-008: Product Status

Authorized users shall be able to activate or deactivate products.

### FR-PROD-009: Product History

The system shall preserve historical product references used in transactions.

---

## 7. Inventory Management

### FR-INV-001: Stock Tracking

The system shall track product stock separately for each warehouse.

### FR-INV-002: Stock Availability

The system shall calculate available stock for the selected warehouse.

### FR-INV-003: Stock In

The system shall support stock receiving from purchases and authorized adjustments.

### FR-INV-004: Stock Out

The system shall record stock reductions resulting from sales and authorized operations.

### FR-INV-005: Negative Stock Prevention

The system shall prohibit stock quantities from becoming negative.

### FR-INV-006: Checkout Stock Validation

The system shall validate available stock before confirming a sale.

### FR-INV-007: Concurrent Stock Protection

The system shall prevent concurrent transactions from overselling the same available inventory.

### FR-INV-008: Stock Movement History

The system shall maintain a history of inventory movements.

### FR-INV-009: Stock Adjustment

Authorized users shall be able to adjust stock with a mandatory reason.

### FR-INV-010: Stock Transfer

The system shall support transferring stock between warehouses.

### FR-INV-011: Transfer Validation

The system shall validate source warehouse stock before confirming a transfer.

### FR-INV-012: Transfer History

The system shall maintain source, destination, quantity, date, and responsible user information for each transfer.

### FR-INV-013: Low Stock Alert

The system shall identify products below their configured minimum stock level.

### FR-INV-014: Inventory Reports

The system shall provide warehouse-level stock and movement reports.

### FR-INV-015: Stock Integrity

Every confirmed stock operation shall create consistent stock movement records.

---

## 8. POS & Sales Management

### FR-POS-001: POS Interface

The system shall provide a user-friendly POS interface.

### FR-POS-002: Product Search

Cashiers shall be able to find products using name, SKU, or barcode.

### FR-POS-003: Shopping Cart

Cashiers shall be able to add, update, and remove products from the cart.

### FR-POS-004: Quantity Management

The system shall allow authorized quantity changes before checkout.

### FR-POS-005: Warehouse Selection

The sale shall identify the warehouse from which stock will be deducted.

### FR-POS-006: Stock Validation

The system shall validate available warehouse stock before checkout.

### FR-POS-007: Duplicate Checkout Prevention

The system shall prevent repeated checkout requests from creating duplicate sales.

### FR-POS-008: Sales Calculation

The system shall calculate subtotal, discount, tax where applicable, and final payable amount.

### FR-POS-009: Discount Management

The system shall enforce discount permissions and company policies.

### FR-POS-010: Customer Selection

Cashiers shall be able to select an existing customer or use a walk-in customer option.

### FR-POS-011: Payment Processing

The system shall support recording full and partial payments.

### FR-POS-012: Multiple Payment Entries

A sale shall support multiple payment entries using supported payment methods.

### FR-POS-013: Sale Confirmation

The system shall confirm a sale only after all required validations succeed.

### FR-POS-014: Invoice Generation

The system shall generate a unique invoice for each completed sale.

### FR-POS-015: Invoice Printing

Users shall be able to view and print sales invoices.

### FR-POS-016: Sales History

Authorized users shall be able to view historical sales.

### FR-POS-017: Sales Return

The system shall support returning eligible items from an original sale.

### FR-POS-018: Return Validation

The system shall prevent returns exceeding the eligible quantity from the original sale.

### FR-POS-019: Return Reason

The system shall record the return reason and responsible user.

### FR-POS-020: Refund Management

The system shall support authorized refund and financial adjustment operations.

### FR-POS-021: Return Inventory Handling

Approved returned items shall be added to sellable stock only when their condition is suitable for resale.

### FR-POS-022: Sales Cancellation

Authorized users shall be able to cancel eligible sales while preserving transaction history and corresponding inventory and financial adjustments.

---

## 9. Purchase Management

### FR-PUR-001: Purchase Creation

Authorized users shall be able to create purchase records.

### FR-PUR-002: Supplier Selection

A purchase shall reference a valid supplier where applicable.

### FR-PUR-003: Purchase Items

A purchase shall contain one or more product items.

### FR-PUR-004: Purchase Quantity

The system shall validate purchase quantities and prices.

### FR-PUR-005: Receiving Warehouse

A purchase shall identify the branch and warehouse receiving the products.

### FR-PUR-006: Partial Receiving

The system shall support receiving part of an ordered purchase quantity.

### FR-PUR-007: Receiving History

The system shall record received quantities and receiving dates.

### FR-PUR-008: Remaining Quantity

The system shall calculate the remaining quantity to be received.

### FR-PUR-009: Inventory Update

Only accepted received quantities shall be added to warehouse inventory.

### FR-PUR-010: Purchase Payment

The system shall support full and partial purchase payments.

### FR-PUR-011: Supplier Balance

The system shall update supplier outstanding balances based on purchases and payments.

### FR-PUR-012: Purchase Reports

Authorized users shall be able to view purchase reports and receiving history.

---

## 10. Customer Management

### FR-CUST-001: Customer Creation

Authorized users shall be able to create customer records.

### FR-CUST-002: Customer Information

Customer records shall support name, phone, email, address, and other relevant details.

### FR-CUST-003: Customer Update

Authorized users shall be able to update customer information.

### FR-CUST-004: Customer Search

Users shall be able to search customers by name or contact details.

### FR-CUST-005: Customer Transaction History

The system shall maintain customer sales and payment history.

### FR-CUST-006: Customer Due Management

The system shall calculate outstanding customer balances.

### FR-CUST-007: Customer Payment Recording

Authorized users shall be able to record customer payments.

### FR-CUST-008: Customer Reports

The system shall provide customer-related reports.

---

## 11. Supplier Management

### FR-SUP-001: Supplier Creation

Authorized users shall be able to create supplier records.

### FR-SUP-002: Supplier Information

Supplier records shall support contact information and business details.

### FR-SUP-003: Supplier Update

Authorized users shall be able to update supplier information.

### FR-SUP-004: Supplier Search

Users shall be able to search suppliers.

### FR-SUP-005: Supplier Purchase History

The system shall maintain supplier purchase history.

### FR-SUP-006: Supplier Payment Recording

Authorized users shall be able to record payments to suppliers.

### FR-SUP-007: Supplier Balance

The system shall calculate supplier outstanding balances.

### FR-SUP-008: Supplier Reports

The system shall provide supplier-related reports.

---

## 12. Basic Accounting & Expense Management

### FR-ACC-001: Basic Accounting Scope

The MVP shall support basic income, expense, due, and cash summary functionality.

### FR-ACC-002: Income Records

The system shall record income from relevant business transactions.

### FR-ACC-003: Expense Creation

Authorized users shall be able to create expense records.

### FR-ACC-004: Expense Categories

The system shall support expense categories.

### FR-ACC-005: Expense Information

Expense records shall include amount, category, date, description, branch where applicable, and responsible user.

### FR-ACC-006: Expense Update

Authorized users shall be able to update eligible expense records with audit history.

### FR-ACC-007: Expense Reports

The system shall provide expense summaries and reports.

### FR-ACC-008: Cash Summary

The system shall calculate cash summaries from recorded cash transactions and authorized adjustments.

### FR-ACC-009: Payment Method Summary

The system shall distinguish Cash, bKash, Nagad, and Bank transactions in financial summaries.

### FR-ACC-010: Customer Due Summary

The system shall display outstanding customer balances.

### FR-ACC-011: Supplier Due Summary

The system shall display outstanding supplier balances.

### FR-ACC-012: Accounting Scope Limitation

Full double-entry accounting, general ledger, and advanced financial statements are outside the MVP scope.

---

## 13. Employee Management

### FR-EMP-001: Employee Creation

Authorized users shall be able to add employees.

### FR-EMP-002: Employee Information

The system shall store employee details and contact information.

### FR-EMP-003: Role Assignment

Authorized users shall be able to assign employee roles.

### FR-EMP-004: Branch Assignment

Employees shall be assignable to authorized branches.

### FR-EMP-005: Permission Management

Authorized users shall be able to manage employee permissions.

### FR-EMP-006: Employee Status

The system shall support employee activation and deactivation.

### FR-EMP-007: Employee Activity

The system shall maintain relevant employee activity records.

---

## 14. Reports & Analytics

### FR-REP-001: Sales Reports

The system shall provide sales reports.

### FR-REP-002: Purchase Reports

The system shall provide purchase reports.

### FR-REP-003: Inventory Reports

The system shall provide warehouse-level inventory reports.

### FR-REP-004: Stock Movement Reports

The system shall provide stock movement history.

### FR-REP-005: Customer Reports

The system shall provide customer transaction and due reports.

### FR-REP-006: Supplier Reports

The system shall provide supplier transaction and outstanding reports.

### FR-REP-007: Expense Reports

The system shall provide expense reports.

### FR-REP-008: Branch Reports

The system shall provide branch-level business summaries.

### FR-REP-009: Date Filtering

Reports shall support relevant date range filters.

### FR-REP-010: Export

Authorized users shall be able to export supported reports.

### FR-REP-011: Access Control

Reports shall respect tenant isolation and branch-level permissions.

---

## 15. Subscription Management

### FR-SUB-001: Free Trial

The system shall provide a 14-day free trial for eligible new companies.

### FR-SUB-002: Trial Activation

The trial shall begin after successful completion of company onboarding.

### FR-SUB-003: Subscription Plans

The platform shall support monthly and yearly subscription plans.

### FR-SUB-004: Subscription Status

The system shall track trial, active, expired, suspended, and other applicable subscription states.

### FR-SUB-005: Subscription Information

Business Owners shall be able to view plan details and subscription status.

### FR-SUB-006: Billing History

Business Owners shall be able to view billing and payment history.

### FR-SUB-007: Trial Expiry

The system shall detect when a company's trial period expires.

### FR-SUB-008: Read-Only Access

After trial expiry, the company shall retain read-only access to historical business data.

### FR-SUB-009: Write Restriction

After trial expiry, normal business write operations shall be blocked.

### FR-SUB-010: Billing Access

The Business Owner shall retain access to billing and subscription management features after trial expiry.

### FR-SUB-011: Reactivation

Verified subscription payment shall restore the company's normal permitted access.

### FR-SUB-012: Data Retention

The system shall not automatically delete historical business data due to trial or subscription expiry.

### FR-SUB-013: Platform Administration

Platform Super Admin shall be able to manage subscription plans and company subscription status.

---

## 16. System Settings & Notifications

### FR-SET-001: Company Settings

Authorized users shall be able to manage company settings.

### FR-SET-002: Branch Settings

Authorized users shall be able to manage permitted branch settings.

### FR-SET-003: Invoice Settings

The system shall support configurable invoice information and formatting.

### FR-SET-004: Notification Management

The system shall provide relevant business and subscription notifications.

### FR-SET-005: Low Stock Notifications

The system shall notify authorized users about low stock conditions.

### FR-SET-006: Trial & Subscription Notifications

The system shall notify Business Owners about trial and subscription expiry.

### FR-SET-007: Activity Notifications

The system may notify users about relevant business activities.

---

## 17. Platform Super Admin

### FR-ADMIN-001: Platform Dashboard

Platform Super Admin shall be able to view platform-level summaries.

### FR-ADMIN-002: Company Management

Platform Super Admin shall be able to view and manage company accounts according to platform policies.

### FR-ADMIN-003: Subscription Plan Management

Platform Super Admin shall be able to create and manage subscription plans.

### FR-ADMIN-004: Subscription Status Management

Platform Super Admin shall be able to manage company subscription status.

### FR-ADMIN-005: Platform User Management

Platform Super Admin shall be able to manage platform-level administrative users.

### FR-ADMIN-006: Platform Audit Logs

The system shall maintain platform-level administrative activity logs.

### FR-ADMIN-007: Tenant Data Protection

Platform administration features shall not bypass tenant data protection controls without explicit authorization and auditability.

---

## 18. Audit Logs & Transaction Integrity

### FR-AUDIT-001: Audit Logging

The system shall record important business operations.

### FR-AUDIT-002: Audit Information

Audit records should include user, action, affected record, timestamp, and relevant context.

### FR-AUDIT-003: Sensitive Operations

Financial adjustments, stock adjustments, permission changes, and subscription changes shall be auditable.

### FR-AUDIT-004: Audit Protection

Normal business users shall not be able to modify or delete audit records.

### FR-TRANS-001: Transaction Consistency

Sales, payments, and inventory updates shall remain consistent.

### FR-TRANS-002: Purchase Consistency

Purchase receiving and stock updates shall remain consistent.

### FR-TRANS-003: Transfer Consistency

Stock transfers shall update source and destination warehouses consistently.

### FR-TRANS-004: Concurrency Protection

Concurrent transactions shall not create negative stock or inconsistent financial records.

### FR-TRANS-005: Duplicate Request Protection

The system shall protect important operations against duplicate submissions and repeated requests.

---

## 19. Global Business Rules

All functional modules must follow these rules:

1. Every tenant-specific record must be associated with the correct company.
2. Users must only access authorized company and branch data.
3. Negative inventory is prohibited.
4. Inventory must be tracked at warehouse level.
5. Stock changes must be traceable through movement records.
6. Sales and purchases must maintain accurate transaction history.
7. Full and partial payments must be supported.
8. Multiple payment entries must be supported where applicable.
9. MVP payment methods are Cash, bKash, Nagad, and Bank.
10. Full double-entry accounting is outside the MVP scope.
11. Trial expiry must restrict write operations while retaining read-only and billing access.
12. Important business operations must generate audit records.
13. Historical financial and inventory records must remain traceable.
14. All operations must respect authentication and permission rules.

---

## 20. Future Enhancements

The following features may be considered after MVP:

- Automated payment gateway integration
- Full double-entry accounting
- Advanced tax and VAT management
- Payroll management
- E-commerce integration
- Advanced manufacturing
- Multi-currency support
- Advanced business intelligence
- Franchise management
- Automated recurring billing

These features are not included in the initial MVP unless formally approved.

---

## 21. Document Status

**Document:** Functional Requirements Specification  
**Version:** 2.0  
**Status:** Draft — Pending Final Requirements Approval  
**Project:** LenDen ERP

This document will be reviewed alongside the Business Rules, Feature Specification, and MVP Scope & Acceptance Criteria before final Phase 01 approval.
