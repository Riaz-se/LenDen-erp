# LenDen ERP
# Business Rules Specification

**Project Name:** LenDen ERP  
**Document Name:** Business Rules Specification  
**Version:** 1.0  
**Status:** Initial Draft  
**Last Updated:** 28 December 2026

---

## 1. Introduction

### 1.1 Purpose

This document defines the business rules that govern the operations of the LenDen ERP platform.

These rules ensure consistent business operations, accurate financial records, inventory control, user authorization, and secure multi-tenant data management.

### 1.2 Scope

The business rules apply to:

- Platform Administration
- Company Registration
- User Management
- Role & Permissions
- Product Management
- POS & Sales
- Inventory Management
- Purchase Management
- Customer Management
- Supplier Management
- Accounting & Expenses
- Employee Management
- Branch Management
- Reports & Analytics
- Subscription Management

---

## 2. Platform & Tenant Rules

### BR-001: Multi-Tenant Architecture

LenDen must operate as a multi-tenant SaaS platform.

### BR-002: Tenant Data Isolation

Each company must only access its own business data.

### BR-003: Tenant Identification

Every company-owned business record must be associated with the appropriate company.

### BR-004: Cross-Tenant Protection

A user from one company must never access or modify another company's private records.

### BR-005: Company Ownership

Every newly registered company must have an authorized Business Owner.

### BR-006: Company Status

A company may have the following statuses:

- Active
- Suspended
- Inactive

Company access must follow its current platform status.

---

## 3. Registration & Authentication Rules

### BR-007: Business Registration

A new business must provide the required owner and company information before completing registration.

### BR-008: Email Verification

The registered email address must be verified according to the platform's verification process.

### BR-009: Initial Branch

A newly registered company must create its first branch during onboarding.

### BR-010: Trial Activation

A successful company onboarding process must activate a 14-day free trial.

### BR-011: Initial Company Administrator

The registering Business Owner must receive initial administrative access to their company.

### BR-012: Authentication

Only authorized and active users may access protected business operations.

---

## 4. User Roles & Permission Rules

### BR-013: Role-Based Access

Every company user must have an assigned role.

### BR-014: Permission Validation

The system must validate permissions before allowing restricted operations.

### BR-015: Branch-Level Restrictions

Users assigned to specific branches must only access authorized branch data.

### BR-016: Owner Authorization

Only authorized company administrators may manage company-level settings and user access.

### BR-017: Employee Deactivation

Deactivated employees must not be allowed to access protected company operations.

### BR-018: Platform Administration Separation

Platform Super Admin permissions must remain separate from company-level administrative permissions.

---

## 5. Product Management Rules

### BR-019: Product Ownership

Every product must belong to a specific company.

### BR-020: Product Identification

Products must have a unique identifier within their company.

### BR-021: SKU Uniqueness

A product SKU must be unique within its company when provided.

### BR-022: Barcode Uniqueness

A product barcode must be unique within its company when provided.

### BR-023: Product Pricing

Purchase price and selling price must not be negative.

### BR-024: Product Deactivation

Products with historical transactions must not be permanently deleted if doing so would damage transaction history.

### BR-025: Product Variants

If product variants are enabled, each variant must maintain its own applicable SKU, barcode, and pricing information.

---

## 6. Inventory Management Rules

### BR-026: Branch-Level Inventory

Inventory quantities must be maintained separately for each applicable branch or warehouse.

### BR-027: Stock Movement History

Every stock-changing operation must generate an appropriate stock movement record.

### BR-028: Stock Increase

Received purchases and authorized stock adjustments may increase inventory.

### BR-029: Stock Decrease

Sales, approved returns to suppliers, and authorized adjustments may decrease inventory.

### BR-030: Negative Stock

Negative inventory must not be allowed by default.

Any future negative-stock policy must be explicitly configurable and permission-controlled.

### BR-031: Stock Adjustment

Only authorized users may perform manual stock adjustments.

### BR-032: Stock Transfer

Stock transfers must maintain separate records for the sending and receiving locations.

### BR-033: Transfer Confirmation

Transferred stock must not be treated as fully received at the destination until the receiving process is confirmed.

### BR-034: Stock Accuracy

Inventory quantities must remain consistent with recorded stock movements.

---

## 7. Sales & POS Rules

### BR-035: Sales Company Ownership

Every sales transaction must belong to the company that created it.

### BR-036: Sales Branch

Every sale must be associated with an authorized branch.

### BR-037: Product Availability

A sale must validate product availability before confirming the transaction.

### BR-038: Sales Quantity

Sales quantity must be greater than zero.

### BR-039: Sales Pricing

The applicable selling price must be recorded in the sales transaction.

Historical sales prices must not change when the product's current price changes.

### BR-040: Discount Authorization

Discounts must follow configured business rules and user permissions.

### BR-041: Sales Completion

A sale must not be considered completed until its required transaction validations succeed.

### BR-042: Inventory Deduction

Completed sales must update the relevant branch or warehouse inventory.

### BR-043: Payment Recording

Every recorded payment must be associated with its relevant sales transaction.

### BR-044: Partial Payment

If credit or partial payments are enabled, the system must track paid and outstanding amounts separately.

### BR-045: Invoice Generation

Each completed sale must have a unique invoice number within the applicable company or configured numbering scope.

### BR-046: Sales Return

Sales returns must reference the original sale whenever applicable.

### BR-047: Return Stock

Returned products must only be added back to sellable inventory after the return has been inspected and approved according to business policy.

### BR-048: Transaction Protection

Completed sales must not be silently overwritten or deleted.

Corrections must use appropriate return, cancellation, or adjustment records.

---

## 8. Purchase Management Rules

### BR-049: Purchase Company Ownership

Every purchase transaction must belong to a specific company.

### BR-050: Supplier Association

A purchase must reference a valid supplier when supplier-based purchasing is used.

### BR-051: Purchase Quantity

Purchase quantities must be greater than zero.

### BR-052: Purchase Price

Purchase prices must not be negative.

### BR-053: Purchase Receiving

Inventory must increase according to the actual accepted quantity of received products.

### BR-054: Partial Receiving

The system must support recording partially received purchase orders.

### BR-055: Purchase Payment

Supplier payments must be recorded against the appropriate purchase or supplier account.

### BR-056: Purchase Return

Purchase returns must reference the original purchase or applicable receiving record.

### BR-057: Purchase History

Completed purchase records must retain their historical transaction information.

---

## 9. Customer Management Rules

### BR-058: Customer Ownership

Every customer record must belong to a specific company.

### BR-059: Customer Identification

Customer phone numbers and other identifying information may be used to search for existing customer records within the company.

### BR-060: Customer Credit

Credit sales must be permitted only according to company policy and user permissions.

### BR-061: Customer Balance

Customer outstanding balances must reflect recorded sales, payments, and approved adjustments.

### BR-062: Customer Payments

Every customer payment must be recorded with its date, amount, method, and related account information.

### BR-063: Customer History

Customer transaction history must remain available according to the user's permissions.

---

## 10. Supplier Management Rules

### BR-064: Supplier Ownership

Every supplier record must belong to a specific company.

### BR-065: Supplier Balance

Supplier balances must reflect purchases, payments, purchase returns, and approved adjustments.

### BR-066: Supplier Payments

Every supplier payment must maintain an appropriate transaction record.

### BR-067: Supplier History

Historical supplier transactions must remain accessible for authorized users.

---

## 11. Accounting & Financial Rules

### BR-068: Financial Precision

Financial calculations must use decimal-based precision.

### BR-069: Transaction Records

Every financial transaction must maintain its amount, date, transaction type, and relevant reference.

### BR-070: Expense Ownership

Every expense must belong to a specific company.

### BR-071: Expense Categorization

Expenses must be assigned to an appropriate expense category.

### BR-072: Expense Authorization

Only authorized users may create, approve, or modify expenses according to their permissions.

### BR-073: Income Recording

Additional business income must be recorded separately from sales revenue where appropriate.

### BR-074: Profit Calculation

Profit calculations must use clearly defined revenue and cost rules.

### BR-075: Historical Financial Records

Financial transactions must not be silently deleted or modified after completion.

Corrections must preserve an appropriate audit trail.

### BR-076: Payment Consistency

Recorded payments must not exceed the applicable outstanding amount unless an explicitly supported advance or overpayment process is used.

---

## 12. Branch Management Rules

### BR-077: Branch Ownership

Every branch must belong to one company.

### BR-078: Branch Identification

Branch codes must be unique within their company.

### BR-079: Initial Branch

Every newly onboarded company must have at least one initial branch.

### BR-080: Branch Deactivation

A branch with historical transactions must not be permanently deleted if doing so would compromise business records.

### BR-081: Branch-Level Transactions

Sales, inventory, purchases, and other applicable operations must reference their relevant branch.

### BR-082: Branch Reporting

Branch reports must only include records belonging to the selected authorized branch.

---

## 13. Employee Management Rules

### BR-083: Employee Ownership

Every employee record must belong to a specific company.

### BR-084: Employee Role

An employee must have an assigned role before accessing restricted business operations.

### BR-085: Employee Branch Assignment

Employee access must follow assigned branch permissions.

### BR-086: Employee Deactivation

Deactivated employees must lose access to protected company operations.

### BR-087: Activity History

Important employee activities must maintain appropriate audit records.

---

## 14. Subscription & Billing Rules

### BR-088: Trial Duration

The standard free trial duration must be 14 days.

### BR-089: Trial Start

The free trial must begin after successful company onboarding.

### BR-090: Subscription Plans

The platform must support configurable monthly and yearly subscription plans.

### BR-091: Subscription Activation

A paid subscription must only become active after the required payment verification.

### BR-092: Subscription Expiry

Expired subscriptions must follow the platform's configured access restrictions.

### BR-093: Subscription Renewal

Authorized company owners must be able to renew subscriptions.

### BR-094: Subscription History

Subscription and payment history must be retained.

### BR-095: Suspension & Reactivation

Platform administrators must be able to suspend and reactivate company access according to platform policy.

### BR-096: Subscription Plan Limits

Plan-based usage limits and feature restrictions must be enforced where configured.

---

## 15. Reports & Data Export Rules

### BR-097: Report Authorization

Users must only access reports permitted by their roles.

### BR-098: Branch Report Restrictions

Branch-restricted users must only view reports for their authorized branches.

### BR-099: Report Accuracy

Reports must be generated using verified and consistent transaction data.

### BR-100: Data Export

Exported reports must follow the same authorization and tenant-isolation rules as normal application views.

---

## 16. Audit & System Rules

### BR-101: Audit Logging

Important business activities must be recorded in an audit log.

### BR-102: Audit Information

Audit records should include:

- User
- Company
- Action
- Related record
- Timestamp
- Relevant change information

### BR-103: Audit Protection

Ordinary users must not be able to modify or delete protected audit records.

### BR-104: Timezone

The system must store timestamps consistently and display dates and times according to the configured timezone.

### BR-105: Duplicate Prevention

Critical operations must use appropriate validation or idempotency controls to prevent accidental duplicate processing.

---

## 17. General Business Rules

1. All company business data must remain tenant-isolated.
2. Every restricted operation must validate user permissions.
3. Every relevant transaction must reference its company.
4. Branch-specific operations must respect branch access.
5. Inventory changes must maintain stock movement history.
6. Financial calculations must maintain accuracy.
7. Historical transaction records must be preserved.
8. Critical operations must use appropriate database transaction handling.
9. Important activities must maintain audit records.
10. Subscription restrictions must be enforced according to platform policy.

---

## 18. Document Status

| Item | Details |
|---|---|
| Document | Business Rules Specification |
| Project | LenDen ERP |
| Version | 1.0 |
| Status | Initial Draft |
| Owner | LenDen ERP Project Team |
| Last Updated | 28 December 2026 |

---

**End of Document**
