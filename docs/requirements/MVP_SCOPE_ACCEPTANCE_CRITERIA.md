
# LenDen — MVP Scope & Acceptance Criteria

**Project Name:** LenDen  
**Product Type:** Enterprise Inventory & POS Management System  
**Tagline:** Smarter Business. Simpler Management.  
**Document Version:** 2.0  
**Status:** Draft — Pending Final Requirements Approval  
**Last Updated:** 28 December 2026

---

## 1. Introduction

### 1.1 Purpose

This document defines the Minimum Viable Product (MVP) scope and acceptance criteria for LenDen ERP.

It identifies the features that must be completed and the conditions that must be satisfied before the MVP can be considered ready for release.

### 1.2 MVP Objective

The objective is to develop a reliable Multi-Tenant SaaS ERP and POS platform for Retail and Wholesale businesses.

The MVP must provide essential business operations, including:

- Business registration and onboarding
- Company and branch management
- User roles and permissions
- Product management
- Warehouse-level inventory
- Purchase management
- POS and sales management
- Customer and supplier management
- Basic accounting
- Reports and analytics
- Subscription management
- Platform administration

---

## 2. Confirmed Architecture Decisions

The following decisions are confirmed and must be followed during MVP development.

### ADR-001: Multi-Tenant Database Architecture

**Decision:** Shared Database + Shared Schema.

Acceptance Criteria:

- Multiple companies can use the same platform.
- Every tenant-specific record is associated with the correct `company_id`.
- Users can only access their authorized company's data.
- Cross-company data access is prevented at the backend and API levels.
- Tenant isolation applies to all business modules.
- PostgreSQL Row-Level Security (RLS) may be implemented as an additional security layer.

### ADR-002: Negative Stock Policy

**Decision:** Negative Stock is Prohibited.

Acceptance Criteria:

- A sale cannot reduce stock below zero.
- Available stock must be validated before checkout.
- Concurrent sales cannot oversell available inventory.
- Stock adjustments must follow authorization rules.
- All stock changes must be recorded in stock movement history.

### ADR-003: Warehouse Architecture

**Decision:** Multiple Warehouses per Branch.

Acceptance Criteria:

- A company can have multiple branches.
- A branch can have multiple warehouses.
- Every warehouse belongs to one branch and company.
- Product stock is tracked separately for each warehouse.
- Stock transfers between warehouses are supported.
- Warehouse-level inventory reports are available.

### ADR-004: MVP Payment Methods

**Decision:** Cash + bKash + Nagad + Bank.

Acceptance Criteria:

- All four payment methods are supported.
- Users can record payments using these methods.
- Payment records contain amount, method, date, and relevant transaction reference.
- Multiple payment entries are supported.
- Partial payments are supported.
- Direct payment gateway/API integration is excluded from the MVP.

### ADR-005: MVP Accounting Scope

**Decision:** Basic Income, Expense, Due & Cash Summary.

Acceptance Criteria:

- Income records can be maintained.
- Expense records can be created and categorized.
- Customer outstanding balances can be tracked.
- Supplier outstanding balances can be tracked.
- Cash summaries can be calculated.
- Payment methods remain distinguishable in financial summaries.
- Full double-entry accounting and advanced general ledger functionality are excluded.

### ADR-006: Trial Expiry Policy

**Decision:** Read-only Access + Billing Access.

Acceptance Criteria:

- A 14-day trial starts after successful company onboarding.
- Trial expiry is detected by the system.
- Normal business write operations are blocked after expiry.
- Historical business data remains accessible in read-only mode.
- Business Owners retain billing and subscription management access.
- Verified subscription payment restores normal permitted access.
- Historical company data is not automatically deleted because of expiry.

---

## 3. MVP Feature Scope

### 3.1 Authentication & User Management

Included Features:

- Business registration
- Email verification
- Secure login and logout
- Password reset
- User profile management
- Employee invitation
- Role assignment
- Employee activation and deactivation

Acceptance Criteria:

- Users can register successfully.
- Email verification is required.
- Registered users can authenticate securely.
- Users can reset forgotten passwords.
- Authorized users can invite employees.
- Unauthorized users cannot access protected features.

### 3.2 Multi-Tenant Company Management

Included Features:

- Company registration
- Company profile
- Company settings
- Tenant identification
- Tenant-level data isolation
- Company suspension and reactivation

Acceptance Criteria:

- A verified Business Owner can create a company.
- Every company has a unique identity.
- Company data remains isolated.
- Unauthorized cross-company access is prevented.
- Company suspension restricts business operations according to platform policy.

### 3.3 Roles & Permissions

Included Features:

- Platform Super Admin
- Business Owner
- Business Admin
- Branch Manager
- Salesperson / Cashier
- Inventory Manager
- Purchase Manager
- Accountant
- General Staff
- Role-based permissions
- Branch-level access control

Acceptance Criteria:

- Each user receives an authorized role.
- Users can only perform permitted operations.
- Branch restrictions are enforced.
- Sensitive operations require appropriate permissions.
- Permission changes are recorded in audit logs.

### 3.4 Branch & Warehouse Management

Included Features:

- Branch creation
- Branch information management
- Employee branch assignment
- Multiple warehouses per branch
- Warehouse information management
- Warehouse activation and deactivation

Acceptance Criteria:

- Companies can create multiple branches.
- Branches can contain multiple warehouses.
- Warehouses belong to the correct branch and company.
- Employees can access only authorized branches and warehouses.
- Stock operations identify the relevant warehouse.

### 3.5 Product Management

Included Features:

- Product creation
- Product update
- Product search
- SKU management
- Barcode management
- Category management
- Brand management
- Unit management
- Product pricing
- Product status management

Acceptance Criteria:

- Authorized users can create and update products.
- Products belong to the correct company.
- SKU uniqueness is enforced within a company.
- Products can be searched by name, SKU, or barcode.
- Purchase and selling prices cannot be negative.
- Historical transaction references remain valid.

### 3.6 Inventory Management

Included Features:

- Warehouse-level stock tracking
- Stock receiving
- Stock deduction
- Stock adjustment
- Stock transfer
- Stock movement history
- Low-stock alerts
- Inventory reports

Acceptance Criteria:

- Stock is maintained separately per product and warehouse.
- Negative stock is prohibited.
- Sales validate stock before checkout.
- Concurrent operations cannot create negative stock.
- Stock adjustments require authorization and a reason.
- Transfers validate source stock.
- Transfers update source and destination warehouses consistently.
- Every confirmed stock operation generates movement history.
- Returned products enter sellable inventory only after condition approval.

### 3.7 Purchase Management

Included Features:

- Purchase creation
- Supplier selection
- Purchase item management
- Purchase receiving
- Partial purchase receiving
- Purchase payment recording
- Supplier balance tracking
- Purchase history

Acceptance Criteria:

- Authorized users can create purchases.
- Every purchase identifies its receiving warehouse.
- Partial receiving is supported.
- Ordered, received, and remaining quantities are tracked.
- Only accepted received quantities update inventory.
- Full and partial purchase payments are supported.
- Supplier outstanding balances are calculated correctly.
- Purchase history is preserved.

### 3.8 POS & Sales Management

Included Features:

- POS interface
- Product search
- Barcode-based product selection
- Shopping cart
- Quantity management
- Customer selection
- Warehouse selection
- Discount management
- Sales calculation
- Checkout
- Invoice generation
- Invoice printing
- Sales history
- Sales return
- Refund and cancellation management

Acceptance Criteria:

- Cashiers can add and remove products from the cart.
- The system calculates the payable amount accurately.
- The selected warehouse is identified.
- Available stock is validated before checkout.
- Negative stock is prevented.
- Duplicate checkout requests cannot create duplicate sales.
- Each completed sale has a unique invoice number.
- Multiple payment entries are supported.
- Partial payment is supported.
- Sales returns reference the original sale.
- Returned quantities cannot exceed eligible quantities.
- Refunds and cancellations follow authorization rules.
- Historical sales records remain traceable.

### 3.9 Customer Management

Included Features:

- Customer creation
- Customer update
- Customer search
- Customer transaction history
- Customer payment recording
- Customer due management

Acceptance Criteria:

- Customers belong to the correct company.
- Authorized users can create and update customers.
- Customer transaction history is available.
- Customer due balances reflect sales, payments, returns, and adjustments.
- Customer payment history is maintained.

### 3.10 Supplier Management

Included Features:

- Supplier creation
- Supplier update
- Supplier search
- Supplier purchase history
- Supplier payment recording
- Supplier balance management

Acceptance Criteria:

- Suppliers belong to the correct company.
- Authorized users can manage supplier information.
- Purchase history is available.
- Supplier balances reflect purchases and payments.
- Supplier payment history is maintained.

### 3.11 Basic Accounting & Expense Management

Included Features:

- Income records
- Expense records
- Expense categories
- Customer due summary
- Supplier due summary
- Cash summary
- Payment method summary
- Basic financial reports

Acceptance Criteria:

- Authorized users can record expenses.
- Expense records include amount, category, date, and responsible user.
- Income and expense summaries are available.
- Customer and supplier outstanding balances are available.
- Cash summaries use recorded cash transactions and adjustments.
- Cash, bKash, Nagad, and Bank amounts are distinguishable.
- Financial records preserve historical transaction references.

**MVP Limitation:**

The following are excluded:

- Full double-entry accounting
- Advanced general ledger
- Advanced financial statements
- Complex tax accounting

### 3.12 Employee Management

Included Features:

- Employee creation
- Employee information
- Role assignment
- Branch assignment
- Permission management
- Employee activation and deactivation
- Activity tracking

Acceptance Criteria:

- Authorized users can manage employees.
- Employee roles and branch assignments are enforced.
- Deactivated employees cannot access protected operations.
- Relevant employee activities are auditable.

### 3.13 Dashboard & Reports

Included Features:

- Business dashboard
- Sales summary
- Purchase summary
- Inventory summary
- Low-stock information
- Income and expense summary
- Customer due summary
- Supplier due summary
- Branch-level summary
- Sales reports
- Purchase reports
- Inventory reports
- Financial reports
- Date filtering
- Report export

Acceptance Criteria:

- Dashboard information reflects recorded business transactions.
- Reports respect company and branch permissions.
- Inventory reports show warehouse-level stock.
- Financial reports use recorded payments and adjustments.
- Authorized users can filter relevant reports.
- Exported data follows the same access restrictions as on-screen reports.

### 3.14 Subscription Management

Included Features:

- 14-day free trial
- Monthly subscription plan
- Yearly subscription plan
- Subscription status
- Billing information
- Payment history
- Trial expiry notification
- Subscription expiry notification
- Subscription reactivation

Acceptance Criteria:

- Trial starts after onboarding completion.
- Subscription status is tracked.
- Business Owners can view subscription details.
- Trial expiry blocks normal write operations.
- Read-only access remains available.
- Billing access remains available to the Business Owner.
- Verified payment restores normal permitted access.
- Historical data remains protected.

### 3.15 Platform Super Admin

Included Features:

- Platform dashboard
- Company management
- Subscription plan management
- Subscription status management
- Platform user management
- Platform audit logs

Acceptance Criteria:

- Platform Super Admin can manage platform-level operations.
- Company suspension and reactivation are supported.
- Subscription plans can be managed.
- Platform actions are recorded in audit logs.
- Platform administration does not automatically grant unrestricted access to tenant data.

### 3.16 Audit Logs & Security

Included Features:

- User activity logging
- Stock adjustment logs
- Financial adjustment logs
- Permission change logs
- Subscription activity logs
- Transaction history
- Secure API authorization
- Tenant isolation enforcement

Acceptance Criteria:

- Important business operations generate audit records.
- Audit records identify the responsible user and timestamp.
- Sensitive operations are traceable.
- Normal business users cannot modify or delete audit records.
- API endpoints enforce authentication and permissions.
- Cross-company access is prevented.

---

## 4. MVP Payment Scope

The MVP supports the following payment methods:

| Payment Method | MVP Support |
|---|---|
| Cash | Yes |
| bKash | Yes — Manual Recording |
| Nagad | Yes — Manual Recording |
| Bank | Yes — Manual Recording |

Payment Requirements:

- Full payment
- Partial payment
- Multiple payment entries
- Payment history
- Outstanding balance calculation
- Payment method summaries
- Authorized payment adjustments

**Excluded:** Direct payment gateway and automated payment API integrations.

---

## 5. MVP Subscription Scope

| Feature | MVP Support |
|---|---|
| 14-day free trial | Yes |
| Monthly plan | Yes |
| Yearly plan | Yes |
| Trial expiry detection | Yes |
| Read-only access after expiry | Yes |
| Billing access after expiry | Yes |
| Historical data retention | Yes |
| Payment verification and reactivation | Yes |
| Advanced automated recurring billing | No |

Subscription plan pricing and individual plan limits will be finalized separately.

---

## 6. Out of Scope for MVP

The following features are excluded from the initial MVP:

1. Full double-entry accounting
2. Advanced general ledger
3. Automated payment gateway integration
4. Advanced payroll management
5. E-commerce marketplace
6. Advanced manufacturing and production
7. Multi-currency accounting
8. Advanced tax and VAT automation
9. Franchise management
10. Advanced business intelligence
11. Automated recurring billing
12. Complex external integrations

These features may be introduced in future development phases.

---

## 7. Global MVP Acceptance Criteria

The MVP will be considered functionally acceptable only when all applicable criteria below are satisfied.

### 7.1 Security

- Tenant isolation is enforced.
- Unauthorized cross-company access is prevented.
- Role-based permissions work correctly.
- Branch-level restrictions are enforced.
- Sensitive operations are auditable.

### 7.2 Inventory Integrity

- Warehouse-level stock is accurate.
- Negative stock is impossible through supported operations.
- Concurrent sales cannot oversell inventory.
- Stock movements are traceable.
- Stock transfers maintain consistent balances.

### 7.3 Financial Integrity

- Sales totals are accurate.
- Purchase totals are accurate.
- Partial payments are supported.
- Multiple payment entries are supported.
- Customer and supplier balances are accurate.
- Financial adjustments are traceable.

### 7.4 Transaction Integrity

- Duplicate checkout is prevented.
- Sales and inventory updates remain consistent.
- Purchase receiving and inventory updates remain consistent.
- Stock transfers update both warehouses consistently.
- Failed transactions do not leave partial or inconsistent records.

### 7.5 Subscription Integrity

- Trial activation occurs after onboarding.
- Trial expiry is enforced.
- Expired companies cannot perform normal write operations.
- Read-only and billing access remain available as specified.
- Verified payment restores permitted operations.

### 7.6 Usability

- Core workflows are understandable.
- Validation messages are clear.
- The interface is responsive.
- Users can access features according to their roles.

### 7.7 Reporting

- Reports use accurate transaction data.
- Reports respect tenant and branch restrictions.
- Inventory reports use warehouse-level records.
- Financial reports distinguish payment methods.

---

## 8. MVP Release Checklist

Before MVP release, the following must be completed:

- [ ] Authentication and registration
- [ ] Email verification
- [ ] Company onboarding
- [ ] Multi-tenant data isolation
- [ ] Role-based permissions
- [ ] Branch management
- [ ] Multiple warehouses per branch
- [ ] Product management
- [ ] Warehouse-level inventory
- [ ] Negative stock prevention
- [ ] Concurrent checkout protection
- [ ] Stock movement history
- [ ] Stock transfers
- [ ] Purchase management
- [ ] Partial purchase receiving
- [ ] POS and sales
- [ ] Duplicate checkout prevention
- [ ] Invoice generation
- [ ] Sales returns and refunds
- [ ] Customer management
- [ ] Supplier management
- [ ] Cash, bKash, Nagad, and Bank payment recording
- [ ] Partial and multiple payments
- [ ] Basic accounting and expenses
- [ ] Customer and supplier due tracking
- [ ] Employee management
- [ ] Dashboard and reports
- [ ] Subscription management
- [ ] Trial expiry restrictions
- [ ] Read-only and billing access after trial expiry
- [ ] Platform Super Admin
- [ ] Audit logs
- [ ] Security testing
- [ ] Automated tests
- [ ] Deployment readiness
- [ ] Documentation

---

## 9. MVP Completion Definition

The LenDen MVP will be considered complete when:

1. All approved MVP features are implemented.
2. All critical acceptance criteria pass.
3. Tenant isolation and authorization tests pass.
4. Inventory and financial integrity tests pass.
5. Subscription expiry restrictions work correctly.
6. Critical user workflows pass testing.
7. No unresolved critical security or data integrity issues remain.
8. Deployment and operational documentation are available.

---

## 10. Document Status

**Document:** MVP Scope & Acceptance Criteria  
**Version:** 2.0  
**Status:** Draft — Pending Final Requirements Approval  
**Project:** LenDen ERP

This document will be reviewed alongside the FRS, Business Rules, Feature Specification, and Requirements Review Report before final Phase 01 approval.
