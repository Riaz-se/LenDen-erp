
# LenDen ERP
# Feature Specification

**Project Name:** LenDen ERP  
**Tagline:** Smarter Business. Simpler Management.  
**Document Name:** Feature Specification  
**Version:** 2.0  
**Status:** Draft - Updated for Requirements Alignment  
**Last Updated:** 28 December 2026

---

# 1. Introduction

## 1.1 Purpose

This document defines the features and functional capabilities of the LenDen ERP platform.

It describes the major business modules, their sub-features, user actions, system behavior, and MVP priorities.

This document serves as a functional reference for UI/UX design, database design, backend development, testing, and future enhancements.

## 1.2 Product Overview

LenDen is a multi-tenant SaaS-based ERP and POS management platform designed primarily for retail and wholesale businesses.

The platform enables businesses to manage products, inventory, sales, purchases, customers, suppliers, employees, branches, warehouses, basic accounting, and business reports through a centralized system.

Each registered company operates within an isolated business environment.

## 1.3 Target Business Types

- Retail businesses
- Wholesale businesses

Future expansion may support:

- Super shops
- Pharmacies
- Fashion and clothing stores
- Electronics businesses
- Restaurants
- Other business categories

## 1.4 Target Users

- Platform Super Admin
- Business Owner
- Business Admin
- Branch Manager
- Salesperson / Cashier
- Inventory Manager
- Purchase Manager
- Accountant
- General Staff

## 1.5 System Architecture Overview

LenDen will follow a multi-tenant SaaS architecture.

Key architectural characteristics:

- Shared Database + Shared Schema.
- Tenant-specific records will be associated with a company.
- Tenant isolation will be enforced through backend authorization and query-level restrictions.
- Branches may contain multiple warehouses.
- Inventory will be tracked at warehouse level.
- Role-Based Access Control (RBAC) will control user permissions.
- Important business transactions will maintain audit history.

---

# 2. Platform Administration

Platform Administration provides platform-level management capabilities to authorized Platform Super Admin users.

## 2.1 Platform Dashboard

Features:

- View total registered companies.
- View active and inactive companies.
- View trial and paid subscriptions.
- View expired and suspended subscriptions.
- Monitor platform activity.
- View subscription payment summaries.
- View platform-level operational statistics.

## 2.2 Company Management

Features:

- View registered companies.
- Search and filter companies.
- View company details.
- View company registration information.
- View company subscription status.
- Activate or suspend a company.
- Manage company account status.
- Monitor company activity.
- View company subscription history.

Platform-level company management must not expose unrestricted access to tenant business data.

## 2.3 Subscription Plan Management

Features:

- Create subscription plans.
- Update plan information.
- Define monthly pricing.
- Define yearly pricing.
- Configure feature availability.
- Define usage limits.
- Activate or deactivate plans.
- View plan-wise subscriptions.

Plan pricing and usage limits will be configurable.

Final commercial plans and limits will be determined separately.

## 2.4 Platform User Management

Features:

- View platform administrator accounts.
- Create authorized platform administrators.
- Assign platform-level permissions.
- Activate or deactivate platform administrator accounts.
- Monitor platform administrative activities.

Platform administrator permissions must remain separate from company-level roles.

## 2.5 Platform Subscription Monitoring

Features:

- View company trial status.
- View paid subscription status.
- View subscription start and expiry dates.
- View subscription payment records.
- Verify manually recorded subscription payments.
- Monitor subscription renewals.
- Suspend or reactivate company access according to authorized platform operations.

---

# 3. Authentication & User Management

## 3.1 Business Registration

Features:

- Business Owner registration.
- Email verification.
- Secure password creation.
- Company information submission.
- First/main branch creation.
- Automatic 14-day free trial activation after successful onboarding.
- Business Owner becomes the first company administrator.

Registration flow:

1. Business Owner submits registration information.
2. System verifies the email address.
3. Business Owner submits company information.
4. System creates the company.
5. System creates the first/main branch.
6. System activates the 14-day free trial.
7. Business Owner receives access to the company dashboard.

## 3.2 Login & Logout

Features:

- Email and password login.
- Secure logout.
- Session management.
- Login validation.
- Account status verification.
- Company membership verification.
- Role and permission verification.
- Appropriate access restriction for inactive or expired accounts.

## 3.3 Password Management

Features:

- Forgot password.
- Password reset through email.
- Change password.
- Password validation.
- Secure password storage.
- Password reset token validation.

## 3.4 Employee Invitations

Features:

- Invite employees through email.
- Assign predefined roles.
- Assign company-level access.
- Assign branch access.
- Assign warehouse access where applicable.
- Accept or reject invitations.
- Activate or deactivate employee accounts.
- Update employee access permissions.

## 3.5 User Profile

Features:

- View personal profile.
- Update personal information.
- Change profile image.
- Change account password.
- View assigned company and role information.

## 3.6 Role & Permission Management

Features:

- Support predefined user roles.
- Assign role-based permissions.
- Restrict unauthorized actions.
- Apply branch-level access restrictions.
- Apply warehouse-level access restrictions.
- Support authorized custom permission assignment where configured.

All permission checks must be enforced by the backend, not only by the user interface.

---

# 4. Dashboard & Analytics

## 4.1 Business Dashboard

Features:

- Total sales overview.
- Total purchases overview.
- Total products.
- Total customers.
- Total suppliers.
- Total stock overview.
- Total stock valuation.
- Total expenses.
- Customer outstanding balance.
- Supplier outstanding balance.
- Basic income and expense summary.

Dashboard information must respect the user's company, branch, and role permissions.

## 4.2 Sales Analytics

Features:

- Daily sales summary.
- Weekly sales summary.
- Monthly sales summary.
- Yearly sales summary.
- Sales trend charts.
- Product-wise sales overview.
- Branch-wise sales overview.
- Payment method-wise sales summary.

## 4.3 Inventory Analytics

Features:

- Total stock overview.
- Warehouse-wise stock overview.
- Branch-wise stock overview.
- Low-stock products.
- Out-of-stock products.
- Stock valuation.
- Stock movement summary.
- Recent stock adjustments.
- Pending stock transfers.

## 4.4 Financial Analytics

MVP financial analytics will focus on basic business financial information.

Features:

- Sales revenue summary.
- Additional income summary.
- Expense summary.
- Customer outstanding balances.
- Supplier outstanding balances.
- Basic cash balance summary.
- Basic income and expense comparison.

Full double-entry accounting and advanced financial statements are outside the MVP scope.

## 4.5 Branch Analytics

Features:

- Branch-wise sales.
- Branch-wise stock overview.
- Branch-wise purchases.
- Branch-wise expenses.
- Branch performance comparison.
- Branch-specific business summaries.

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
- Retail selling price.
- Wholesale selling price.
- Product description.
- Product image.
- Product status.

Product records must belong to the appropriate company.

SKU and barcode uniqueness must be enforced within the relevant company scope.

## 5.2 Product Management

Features:

- View product list.
- Search products.
- Filter products.
- Sort products.
- Update product information.
- Activate or deactivate products.
- Archive products when appropriate.
- View product details.
- View product stock summary.

Products with historical transactions must not be permanently deleted in a way that damages transaction history.

## 5.3 Product Categories

Features:

- Create product categories.
- Update categories.
- View category list.
- Search categories.
- Organize products by category.
- Delete unused categories where permitted.
- Prevent deletion when existing business records depend on the category, unless an appropriate alternative is provided.

## 5.4 Product Pricing

Features:

- Set purchase price.
- Set retail selling price.
- Set wholesale selling price.
- Update product prices.
- Maintain transaction-specific historical prices.
- Support configurable tax and discount rules where enabled.

Historical sales and purchase records must preserve the prices applied at transaction time.

## 5.5 Product Variants

Future-ready capabilities:

- Product size.
- Product color.
- Product attributes.
- Variant-specific SKU.
- Variant-specific barcode.
- Variant-specific pricing.
- Variant-specific inventory.

Advanced product variant management may be introduced after the initial MVP.

---

# 6. POS & Sales Management

## 6.1 POS Interface

Features:

- Search products.
- Scan product barcodes.
- Add products to cart.
- Update product quantities.
- Remove products from cart.
- Select the selling warehouse.
- View available stock.
- View cart subtotal.
- Apply authorized discounts.
- Calculate applicable taxes.
- Calculate payable amount.
- Display payment summary.

POS stock availability must be checked against the selected warehouse.

## 6.2 Customer Selection

Features:

- Select existing customer.
- Create a new customer.
- Support walk-in customers.
- View customer balance.
- View customer transaction summary.
- Support authorized credit sales.

## 6.3 Checkout

Supported MVP payment methods:

- Cash
- bKash
- Nagad
- Bank

Features:

- Record payment method.
- Record payment amount.
- Support multiple payment entries for one sale.
- Support partial payments.
- Calculate total paid amount.
- Calculate outstanding customer balance.
- Calculate change for applicable cash payments.
- Complete sales transaction.
- Generate a unique sales transaction reference.

Payment methods in the MVP will be recorded and tracked manually.

Direct payment gateway or mobile financial service API integration is outside the MVP scope.

### Checkout Rules

- Stock availability must be validated before completing a sale.
- Negative stock is prohibited.
- A sale cannot reduce available stock below zero.
- Concurrent checkout requests must not cause overselling.
- Duplicate checkout submissions must not create duplicate sales.
- Sales and related stock movements must be recorded consistently.
- Financial records must preserve the actual payment details.

## 6.4 Sales Management

Features:

- View sales history.
- Search sales.
- Filter sales by date.
- Filter sales by branch.
- Filter sales by payment status.
- View sale details.
- Track payment status.
- View associated customer information.
- Manage returns according to permission rules.
- View transaction history.

## 6.5 Invoice Management

Features:

- Generate sales invoices.
- Print invoices.
- Download PDF invoices.
- View invoice history.
- Configure company invoice information.
- Configure invoice numbering.
- Display company and branch information.
- Display products, quantities, prices, discounts, taxes, and payment details.

## 6.6 Sales Returns

Features:

- Create sales returns.
- Select original sales transaction.
- Select returned products.
- Record return quantities.
- Calculate return amount.
- Record refund or adjustment information.
- Update inventory when returned goods are approved for restocking.
- Maintain return history.
- Apply authorized approval rules.

### Sales Return Rules

- Returned quantities must not exceed the eligible quantity from the original sale.
- Return operations must maintain financial and inventory consistency.
- Stock must only be increased when the returned goods are approved for restocking.
- Refunds and customer balance adjustments must be recorded.
- Return history must remain available for audit.

---

# 7. Inventory Management

## 7.1 Stock Management

Features:

- View current stock.
- View branch-wise stock.
- View warehouse-wise stock.
- View product stock details.
- Monitor low-stock products.
- Monitor out-of-stock products.
- Adjust stock with authorized permissions.
- View stock valuation.
- View available stock for POS operations.

### Inventory Rules

- Stock must be tracked per product per warehouse.
- A branch may contain multiple warehouses.
- Negative stock is prohibited.
- Stock cannot be reduced below the available quantity.
- Stock changes must generate corresponding stock movement records.
- Concurrent operations must not cause inaccurate stock balances.

## 7.2 Stock Movements

Features:

- Record stock increases.
- Record stock decreases.
- Track stock adjustments.
- Track sales-related stock movements.
- Track purchase-related stock movements.
- Track sales return movements.
- Track purchase return movements.
- Track warehouse transfer movements.
- Maintain complete stock movement history.
- Record movement date and responsible user.
- Record relevant transaction references.

Stock movement records must support inventory auditing and transaction traceability.

## 7.3 Warehouse Management

Features:

- Create warehouses.
- Update warehouse information.
- View warehouse list.
- Assign warehouses to branches.
- Manage warehouse status.
- View warehouse stock.
- View warehouse stock movement history.

A warehouse must belong to a valid company and branch.

## 7.4 Stock Transfer

Features:

- Transfer stock between warehouses.
- Support transfers between branches through their warehouses.
- Record transfer quantities.
- Select source warehouse.
- Select destination warehouse.
- Track transfer status.
- Confirm received stock.
- Maintain transfer history.

### Stock Transfer Rules

- Source warehouse must have sufficient available stock.
- A transfer must not create negative stock.
- Transfer quantities must be validated.
- Stock movements must be recorded for both source and destination.
- Transfer status must be traceable.
- Unauthorized users must not initiate or approve restricted transfers.

## 7.5 Stock Alerts

Features:

- Configure minimum stock levels.
- Generate low-stock alerts.
- Generate out-of-stock alerts.
- View warehouse-specific stock alerts.
- Notify authorized users about stock shortages.

---

# 8. Purchase Management

## 8.1 Purchase Creation

Features:

- Create purchase orders.
- Select suppliers.
- Select receiving branch and warehouse.
- Add products.
- Set purchase quantities.
- Set purchase prices.
- Calculate purchase subtotal.
- Apply authorized discounts or taxes where configured.
- Calculate purchase totals.
- Save draft purchases.

## 8.2 Purchase Management

Features:

- View purchase history.
- Search purchases.
- Filter purchases.
- View purchase details.
- Update draft purchase orders.
- Track purchase status.
- View supplier information.
- View purchase payment status.

## 8.3 Purchase Receiving

Features:

- Receive purchased products.
- Record received quantities.
- Support partial receiving.
- Support receiving in multiple stages.
- Select receiving warehouse.
- Update inventory after successful receiving.
- Maintain receiving history.
- View pending receiving quantities.
- Complete receiving when applicable.

### Purchase Receiving Rules

- Received quantity must be validated against the outstanding purchase quantity.
- Partial receiving must be supported.
- Stock must increase only for successfully received quantities.
- Every receiving operation must create stock movement records.
- Duplicate receiving submissions must not increase stock more than once.
- Receiving history must remain available for auditing.

## 8.4 Purchase Payments

Features:

- Record supplier payments.
- Support Cash, bKash, Nagad, and Bank payment records.
- Support partial supplier payments.
- Track total purchase amount.
- Track paid amount.
- Track outstanding supplier balance.
- View payment history.
- View supplier payment status.

Direct payment gateway integration is outside the MVP scope.

## 8.5 Purchase Returns

Features:

- Create purchase returns.
- Select original purchase.
- Record returned products.
- Record return quantities.
- Calculate return amounts.
- Update stock after approved return.
- Adjust supplier outstanding balance where applicable.
- Maintain purchase return history.

### Purchase Return Rules

- Return quantities must not exceed eligible received quantities.
- Inventory must be reduced through stock movement records.
- Supplier balance adjustments must be traceable.
- Return operations must respect user permissions.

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
- Customer status.

Customer records must belong to the appropriate company.

## 9.2 Customer Management

Features:

- View customer list.
- Search customers.
- Filter customers.
- Update customer information.
- Activate or deactivate customers.
- View customer details.
- View customer transaction summary.

## 9.3 Customer Transactions

Features:

- View sales history.
- View payment history.
- View outstanding balances.
- View customer statements.
- View sales returns.
- View refund and adjustment history.

## 9.4 Customer Credit Management

Features:

- Record credit sales.
- Record customer payments.
- Support partial customer payments.
- Track outstanding balances.
- Monitor overdue balances.
- View customer due history.
- Maintain customer payment records.

Customer outstanding balances must be updated consistently after sales, payments, returns, and authorized adjustments.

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
- Supplier status.

Supplier records must belong to the appropriate company.

## 10.2 Supplier Management

Features:

- View supplier list.
- Search suppliers.
- Filter suppliers.
- Update supplier information.
- Activate or deactivate suppliers.
- View supplier details.

## 10.3 Supplier Transactions

Features:

- View purchase history.
- View payment history.
- View outstanding balances.
- View supplier statements.
- View purchase return history.
- View payment and adjustment history.

## 10.4 Supplier Due Management

Features:

- Record supplier payments.
- Support partial payments.
- Track outstanding supplier balances.
- Monitor overdue amounts.
- View supplier due history.
- Maintain payment records.

Supplier balances must be updated consistently after purchases, receiving, payments, purchase returns, and authorized adjustments.

---

# 11. Accounting & Expense Management

The MVP will provide basic business accounting capabilities.

Full double-entry accounting, general ledger, advanced financial statements, and complex accounting automation are outside the initial MVP scope.

## 11.1 Expense Categories

Features:

- Create expense categories.
- Update expense categories.
- View expense categories.
- Organize business expenses.
- Delete unused categories where permitted.

## 11.2 Expense Management

Features:

- Record expenses.
- Select expense category.
- Record expense amount.
- Select payment method.
- Record transaction date.
- Add description.
- Attach supporting documents.
- View expense history.
- Update eligible expense records with authorized permissions.

Supported MVP payment methods:

- Cash
- bKash
- Nagad
- Bank

## 11.3 Income Management

Features:

- Record additional business income.
- Categorize income.
- Record income amount.
- Record payment method.
- Add description.
- View income history.

Sales revenue must be derived from sales transactions rather than being treated as an unrelated duplicate income entry.

## 11.4 Financial Summary

Features:

- Total additional income.
- Total sales revenue.
- Total expenses.
- Basic income and expense summary.
- Customer outstanding balance.
- Supplier outstanding balance.
- Basic financial overview.

### Accounting Scope Rules

- The MVP focuses on basic income, expense, due, and cash summaries.
- Sales and purchase transactions must maintain their own financial records.
- Financial summaries must use consistent transaction data.
- Full double-entry accounting is not included in the MVP.
- Advanced profit and loss statements and balance sheets are future enhancements.

## 11.5 Cash Management

Features:

- Track recorded cash transactions.
- View cash receipts.
- View cash payments.
- Monitor basic cash balance.
- View cash transaction history.
- View basic cash summary.

Cash summaries must distinguish recorded transactions from unpaid customer and supplier balances.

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
- Employee status.

Employee records must belong to the appropriate company.

## 12.2 Employee Management

Features:

- View employee list.
- Search employees.
- Filter employees.
- Update employee details.
- Activate or deactivate employees.
- View employee profile.

## 12.3 Role & Permission Assignment

Features:

- Assign predefined roles.
- Configure authorized permissions.
- Assign company access.
- Assign branch access.
- Assign warehouse access where applicable.
- Update employee access.
- Restrict unauthorized actions.

Role and permission changes must be enforced by backend authorization.

## 12.4 Employee Activity

Features:

- Track important employee activities.
- View authorized activity history.
- Maintain audit records.
- Track important inventory and financial operations.
- Record responsible user for relevant transactions.

---

# 13. Branch Management

## 13.1 Branch Creation

Features:

- Create new branches.
- Branch name.
- Branch address.
- Contact information.
- Branch manager assignment.
- Branch status.

Each branch must belong to a company.

## 13.2 Branch Management

Features:

- View branch list.
- Update branch information.
- Activate or deactivate branches.
- View branch details.
- View assigned employees.
- View associated warehouses.

## 13.3 Branch Operations

Features:

- Manage branch inventory.
- Monitor branch sales.
- Manage branch employees.
- View branch purchases.
- View branch expenses.
- View branch reports.
- Manage branch warehouses.

## 13.4 Inter-Branch Operations

Features:

- Transfer stock between branch warehouses.
- Track stock transfers.
- View transfer status.
- Confirm received stock.
- Monitor branch-wise performance.

Branch operations must respect company-level and branch-level permissions.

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
- Payment method-wise sales report.
- Customer-wise sales report.
- Sales return report.

## 14.2 Purchase Reports

Features:

- Purchase history report.
- Supplier-wise purchase report.
- Purchase payment report.
- Outstanding purchase report.
- Purchase receiving report.
- Purchase return report.

## 14.3 Inventory Reports

Features:

- Current stock report.
- Warehouse-wise stock report.
- Branch-wise stock report.
- Low-stock report.
- Out-of-stock report.
- Stock movement report.
- Stock adjustment report.
- Stock transfer report.
- Stock valuation report.

## 14.4 Financial Reports

MVP financial reports will include:

- Income summary.
- Expense summary.
- Customer due report.
- Supplier due report.
- Basic cash summary.
- Payment history report.

Advanced accounting reports are future enhancements.

## 14.5 Customer & Supplier Reports

Features:

- Customer transaction report.
- Customer due report.
- Customer payment report.
- Supplier transaction report.
- Supplier due report.
- Supplier payment report.

## 14.6 Report Export

Features:

- Export reports to PDF.
- Export reports to Excel.
- Print reports.
- Filter reports by date.
- Filter reports by branch where authorized.

Report access and exported data must respect user permissions and tenant isolation.

---

# 15. Subscription Management

## 15.1 Free Trial

Features:

- Activate a 14-day free trial after successful onboarding.
- Display trial start date.
- Display trial expiry date.
- Show remaining trial days.
- Display current subscription status.
- Notify authorized users before trial expiry.

## 15.2 Subscription Plans

Features:

- View available plans.
- View plan pricing.
- View plan features.
- Compare subscription plans.
- View monthly subscription options.
- View yearly subscription options.

Subscription prices and plan limits will be configurable.

## 15.3 Subscription Purchase

Features:

- Select monthly subscription.
- Select yearly subscription.
- View subscription payment instructions.
- Submit payment information.
- Record subscription payment.
- Allow authorized verification of payment.
- Activate or renew subscription after successful payment verification.

Automated payment gateway integration is not required for the initial MVP.

## 15.4 Subscription Management

Features:

- View current subscription.
- View subscription history.
- View payment history.
- Track subscription start date.
- Track subscription expiry date.
- Renew subscription.
- View subscription status.
- View applicable plan information.

## 15.5 Subscription Expiry

Features:

- Notify users before expiry.
- Detect expired subscriptions.
- Restrict business write operations after expiry.
- Allow read-only access according to subscription policy.
- Allow authorized Business Owner billing access.
- Retain historical business data.
- Allow subscription renewal.
- Restore normal access after successful payment verification.

### Trial & Subscription Expiry Rules

- The 14-day trial begins after successful company onboarding.
- Trial expiry must be calculated using the recorded trial start and expiry dates.
- Expired companies must not perform normal business write operations.
- Historical business data must remain retained.
- Read-only access and billing access must remain available according to the expiry policy.
- Normal access must be restored only after successful payment verification and subscription activation.
- Expiry restrictions must be enforced by backend authorization.

---

# 16. Notifications & Settings

## 16.1 Notifications

Features:

- Low-stock notifications.
- Out-of-stock notifications.
- Sales notifications.
- Purchase notifications.
- Payment notifications.
- Subscription notifications.
- Trial expiry notifications.
- Important system alerts.

Notifications must be delivered only to authorized users.

## 16.2 Company Settings

Features:

- Update company information.
- Upload company logo.
- Configure business information.
- Configure contact information.
- Configure invoice information.
- View company subscription information.

## 16.3 Branch Settings

Features:

- Update branch information.
- Configure branch details.
- Manage branch-specific settings.
- Configure branch contact information.

## 16.4 System Preferences

Features:

- Currency configuration.
- Date format configuration.
- Tax configuration where applicable.
- Invoice numbering configuration.
- Business preferences.
- Notification preferences.

Settings must be restricted to authorized users.

---

# 17. Global Platform Features

The following capabilities apply across relevant modules.

## 17.1 Multi-Tenant Data Isolation

- Every company must operate within an isolated business environment.
- Tenant-specific records must be associated with a company.
- Company-level data access must be restricted using company identity.
- Backend queries must enforce tenant restrictions.
- Users must not access another company's data by manipulating URLs, IDs, API requests, or form submissions.
- Cross-tenant data access must be prohibited.
- PostgreSQL Row-Level Security may be considered as an additional security layer.

## 17.2 Role-Based Access Control

- Support predefined roles.
- Restrict unauthorized actions.
- Enforce permissions at backend and API levels.
- Support branch-level restrictions.
- Support warehouse-level restrictions where applicable.
- Record important permission and role changes.

## 17.3 Search, Filtering & Pagination

- Search relevant business records.
- Filter records by applicable fields.
- Sort records.
- Support pagination.
- Apply tenant and permission restrictions to search results.

## 17.4 Data Validation

- Validate required fields.
- Validate numeric values.
- Validate transaction quantities.
- Validate payment amounts.
- Validate company and branch ownership.
- Validate warehouse access.
- Prevent invalid business transactions.

## 17.5 Audit Logging

- Record important user activities.
- Track important create, update, and delete operations.
- Track stock adjustments.
- Track stock transfers.
- Track sales and purchase operations.
- Track payment and refund activities.
- Track permission changes.
- Record responsible user and transaction references.

## 17.6 Transaction Integrity

- Prevent duplicate checkout submissions.
- Prevent duplicate payment recording.
- Prevent duplicate stock receiving.
- Prevent negative stock.
- Protect stock updates from concurrent transaction conflicts.
- Use database transactions for related financial and inventory operations.
- Maintain traceable transaction history.

## 17.7 Common System Capabilities

- Secure authentication.
- Form validation.
- PDF document generation.
- Data export.
- Responsive user interface.
- Error handling.
- Notification management.
- Consistent user interface across modules.

---

# 18. MVP Feature Prioritization

The initial release will focus on the essential capabilities required to operate a retail or wholesale business.

## 18.1 P0 - Critical MVP Features

| Module | Features |
|---|---|
| Authentication | Business registration, email verification, login, logout, password reset |
| Company Management | Company onboarding, first branch creation, tenant isolation |
| User Management | Employee invitation, predefined roles, permission enforcement |
| Subscription | 14-day trial, subscription status, manual payment recording and verification |
| Product Management | Product creation, SKU, barcode, categories, pricing |
| Branch & Warehouse | Branch management, multiple warehouses per branch |
| Inventory | Warehouse-wise stock, stock movements, adjustments, negative stock prevention |
| POS & Sales | Product search, cart, checkout, payment recording, invoice |
| Payments | Cash, bKash, Nagad, Bank, partial and multiple payment records |
| Purchase | Purchase creation, supplier selection, partial receiving |
| Customer Management | Customer records, sales history, due tracking, payments |
| Supplier Management | Supplier records, purchase history, due tracking, payments |
| Sales Returns | Return recording, stock and financial adjustments |
| Accounting | Basic income, expense, due and cash summaries |
| Audit | Important transaction and user activity history |

## 18.2 P1 - Important Features

| Module | Features |
|---|---|
| Dashboard | Essential business summaries |
| Reports | Essential sales, purchase, inventory and due reports |
| Branch Management | Branch-wise reports and operations |
| Employee Management | Employee details and activity history |
| Stock Transfer | Warehouse-to-warehouse and inter-branch stock transfers |
| Notifications | Low-stock, transaction and subscription alerts |
| Report Export | PDF and Excel export |
| Company Settings | Business and invoice configuration |

## 18.3 P2 - Future Enhancements

- Advanced analytics.
- Advanced accounting.
- Advanced inventory forecasting.
- Advanced approval workflows.
- Advanced discount and pricing rules.
- Product variants.
- Advanced automated notifications.
- Expanded business intelligence.

## 18.4 P3 - Long-Term Enhancements

- Mobile applications.
- Direct payment gateway integrations.
- External accounting integrations.
- Advanced third-party integrations.
- Advanced automation.
- Additional industry-specific modules.

Priorities may be refined during implementation, but MVP scope must remain consistent with the approved MVP Scope & Acceptance Criteria document.

---

# 19. Feature Development Principles

1. All company business data must remain tenant-isolated.
2. Tenant isolation must be enforced at backend and API levels.
3. All important operations must respect role-based permissions.
4. Branch and warehouse access must be restricted according to assigned permissions.
5. Inventory must be tracked at warehouse level.
6. Negative stock must not be allowed.
7. Inventory changes must maintain stock movement history.
8. Financial transactions must maintain accurate and traceable records.
9. Partial customer and supplier payments must be supported.
10. Purchase receiving must support partial receiving.
11. Critical operations must prevent accidental duplicate submissions.
12. Concurrent stock operations must protect inventory accuracy.
13. Sales returns and purchase returns must maintain inventory and financial consistency.
14. Subscription expiry restrictions must be enforced by the backend.
15. Historical business records must be preserved.
16. Modules should be designed for future expansion.
17. Features must be tested before production release.
18. User interfaces must remain consistent across modules.
19. Sensitive operations must generate appropriate audit records.
20. Features must remain aligned with approved requirements and business rules.

---

# 20. Document Status

| Item | Details |
|---|---|
| Document | Feature Specification |
| Project | LenDen ERP |
| Version | 2.0 |
| Status | Draft - Updated for Requirements Alignment |
| Owner | LenDen ERP Project Team |
| Last Updated | 28 December 2026 |

## Related Documents

- BRD.md
- USER_ROLES_PERMISSION_MATRIX.md
- FRS.md
- NFR.md
- BUSINESS_RULES.md
- USER_FLOWS.md
- MVP_SCOPE_ACCEPTANCE_CRITERIA.md
- REQUIREMENTS_REVIEW_REPORT.md

## Document Alignment

This document must remain consistent with:

- Business Requirements Document (BRD)
- Functional Requirements Specification (FRS)
- Non-Functional Requirements (NFR)
- Business Rules
- User Roles & Permission Matrix
- User Flows
- MVP Scope & Acceptance Criteria
- Requirements Review Report

Any future changes to approved architecture decisions or MVP scope must be reflected in the relevant requirements documents.

---

**End of Document**
