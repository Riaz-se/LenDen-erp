# LenDen ERP
# Requirements Review Report

**Project Name:** LenDen ERP  
**Document Name:** Requirements Review Report  
**Version:** 1.0  
**Status:** Draft - Pending Final Approval  
**Last Updated:** 28 December 2026

---

# 1. Introduction

## 1.1 Purpose

This document summarizes the requirements review for LenDen ERP.

It consolidates the confirmed architecture decisions, identifies important requirements gaps, documents their resolutions, and establishes the baseline for the next development phase.

## 1.2 Review Objectives

The objectives of this review are:

- Validate the consistency of existing requirements documents.
- Confirm the multi-tenant architecture.
- Finalize important business and technical decisions.
- Identify missing functional and non-functional requirements.
- Establish clear MVP implementation boundaries.
- Prepare the project for UI/UX design and database architecture.

## 1.3 Documents Reviewed

The following documents are included in this review:

1. BRD.md
2. USER_ROLES_PERMISSION_MATRIX.md
3. FRS.md
4. NFR.md
5. FEATURE_SPECIFICATION.md
6. BUSINESS_RULES.md
7. USER_FLOWS.md
8. MVP_SCOPE_ACCEPTANCE_CRITERIA.md

---

# 2. Confirmed Architecture Decisions

The following decisions have been confirmed by the project owner.

## ADR-001: Database Tenant Architecture

**Decision:** Shared Database + Shared Schema

### Description

All companies will use the same PostgreSQL database and database schema.

Company-specific records will be isolated using a `company_id` relationship.

### Requirements

- Every company-owned record must be associated with a company.
- Tenant-specific queries must enforce company ownership.
- Users cannot access another company's records.
- Tenant isolation must be enforced in backend services and APIs.
- Database relationships must preserve tenant consistency.
- Cross-tenant access attempts must be tested.

### Additional Security

PostgreSQL Row-Level Security may be introduced as an additional protection layer.

### Rationale

This architecture provides a simpler and more cost-effective foundation for a growing SaaS platform.

---

## ADR-002: Negative Stock Policy

**Decision:** Negative Stock Is Not Allowed

### Description

A product's available stock cannot become negative during normal business operations.

### Requirements

- Sales cannot exceed available stock.
- Stock availability must be validated during checkout.
- Concurrent sales must not oversell available stock.
- Stock adjustments require appropriate permissions.
- Unauthorized users cannot bypass stock validation.
- Stock corrections must generate movement records.

### Rationale

Preventing negative stock improves inventory accuracy and reduces operational errors.

---

## ADR-003: Warehouse Structure

**Decision:** Multiple Warehouses per Branch

### Description

A branch may contain multiple warehouses.

Each warehouse belongs to one company and one branch.

### Requirements

- A company can create multiple branches.
- Each branch can contain multiple warehouses.
- Warehouse records must be associated with their company and branch.
- Stock must be tracked by warehouse and product.
- Stock transfers between warehouses must be recorded.
- Warehouse access must respect user permissions.

### Rationale

This structure supports businesses with multiple storage locations and more complex inventory operations.

---

## ADR-004: MVP Payment Methods

**Decision:** Cash + bKash + Nagad + Bank

### Supported Methods

1. Cash
2. bKash
3. Nagad
4. Bank Transfer

### Requirements

- Users can record payments using supported methods.
- Each payment must be associated with its relevant transaction.
- Payment amount must be validated.
- Partial payments must be supported.
- Multiple payments may be associated with one sale or purchase.
- Payment references should be stored where applicable.
- Payment records must preserve transaction history.

### Important Note

Initial payment support means recording and tracking payments.

Direct integration with bKash, Nagad, or banking APIs is not included in the initial MVP.

### Rationale

These methods provide practical payment coverage for the initial target market.

---

## ADR-005: MVP Accounting Scope

**Decision:** Basic Income, Expense, Due & Cash Summary

### Included Features

- Income recording.
- Expense recording.
- Expense categories.
- Customer outstanding balances.
- Supplier outstanding balances.
- Basic cash summary.
- Basic financial reports.
- Payment history.

### Excluded Features

- Full double-entry accounting.
- General Ledger.
- Advanced financial statements.
- Automated tax calculations.
- Advanced bank reconciliation.

### Requirements

- Financial records must be associated with the correct company.
- Financial amounts must use decimal precision.
- Customer and supplier balances must reflect their transactions.
- Payment and refund records must be traceable.
- Financial changes must be logged.
- Reports must use consistent transaction data.

### Rationale

Basic accounting provides essential financial visibility without unnecessarily increasing the initial MVP scope.

---

## ADR-006: Trial Expiry Policy

**Decision:** Read-only + Billing Access

### Description

Every newly registered company receives a 14-day free trial after completing company onboarding.

When the trial expires without an active paid subscription, the company enters restricted read-only mode.

### Requirements

- Trial duration is 14 days.
- Trial start time must be recorded.
- Trial expiry time must be calculated correctly.
- Expired companies cannot create new business transactions.
- Billing and subscription pages remain accessible to authorized owners.
- Existing business records remain preserved.
- Authorized users can view permitted historical information.
- A verified subscription payment restores normal access.

### Rationale

This policy protects business records while encouraging subscription renewal.

---

# 3. Core Architecture Requirements

## 3.1 Multi-Tenant Structure

The platform will follow this conceptual hierarchy:

Platform
- Companies
  - Branches
    - Warehouses
    - Employees
    - Inventory
    - Sales
    - Purchases
    - Customers
    - Suppliers
    - Financial Records

Platform-level users operate separately from company-level users.

## 3.2 Data Ownership

- Platform records belong to the platform.
- Company records belong to a specific company.
- Branch records belong to a company and branch.
- Warehouse records belong to a specific branch.
- Business transactions must preserve their company ownership.

## 3.3 Inventory Architecture

Inventory must be tracked independently for each product and warehouse.

The system must maintain:

- Product
- Warehouse
- Stock
- Stock Movement
- Stock Transfer
- Stock Adjustment

Product information must not be treated as the sole source of inventory quantity.

## 3.4 Financial Architecture

Financial transactions must maintain their own records.

The system must support:

- Sales Payments
- Purchase Payments
- Customer Payments
- Supplier Payments
- Expenses
- Income
- Refunds
- Payment References

Historical transactions must not be silently overwritten.

---

# 4. Requirements Gap Analysis

The following items require explicit implementation rules or further specification.

| ID | Area | Requirement / Resolution |
|---|---|---|
| GAP-001 | Tenant Security | Enforce company-level data isolation |
| GAP-002 | Inventory | Maintain warehouse-level stock |
| GAP-003 | Stock Policy | Prevent negative stock |
| GAP-004 | POS | Prevent duplicate checkout |
| GAP-005 | Payments | Support partial and multiple payments |
| GAP-006 | Sales Return | Maintain stock and financial adjustments |
| GAP-007 | Purchase | Support partial receiving |
| GAP-008 | Supplier Due | Maintain accurate supplier balances |
| GAP-009 | Accounting | Define basic income and expense tracking |
| GAP-010 | Subscription | Apply read-only restrictions after trial expiry |
| GAP-011 | Audit | Record important business activities |
| GAP-012 | Branch Security | Enforce branch-level permissions |
| GAP-013 | Financial Integrity | Preserve transaction history |
| GAP-014 | Concurrency | Prevent stock overselling during simultaneous sales |

---

# 5. Additional Business Rules

The following rules are added to the requirements baseline.

## 5.1 Tenant Rules

- Every company-owned transaction must belong to one company.
- Users must not be able to change company ownership through client-side input.
- Company ownership must be validated on the server.
- Cross-tenant references must be rejected.

## 5.2 Inventory Rules

- Stock must be tracked by warehouse.
- A stock transfer must record its source and destination warehouses.
- A transfer must not increase or decrease total company stock.
- A transfer must not be treated as completed until its required stock movements are recorded.
- Stock cannot become negative.
- Stock adjustments require authorized users and an audit record.

## 5.3 Sales Rules

- A completed sale must have a unique invoice number within its company.
- A completed sale must record its items, quantities, prices, discounts, and payments.
- Available stock must be checked before confirming a sale.
- Concurrent sales must not oversell inventory.
- Duplicate checkout requests must not create duplicate transactions.
- Sales returns must reference the original sale where applicable.

## 5.4 Payment Rules

- A transaction may have multiple payment records.
- Partial payment is supported.
- Payment totals cannot exceed the outstanding amount unless an explicitly supported overpayment or advance-payment workflow is used.
- Each payment must record its method and transaction reference where applicable.
- Payment corrections must preserve an audit trail.

## 5.5 Subscription Rules

- A free trial lasts 14 days.
- Trial expiry must not delete company data.
- Expired companies enter read-only mode.
- Billing access remains available to authorized owners.
- Successful payment verification activates the applicable subscription.

---

# 6. Security & Audit Requirements

The following requirements are mandatory for the MVP:

- Secure authentication.
- Password hashing.
- Role-based access control.
- Company-level tenant isolation.
- Branch-level access restrictions.
- Server-side permission validation.
- Secure password reset.
- Audit logging for important operations.
- Financial transaction history.
- Protection against duplicate requests.
- Secure handling of environment variables and credentials.

Audit records should capture:

- Company
- User
- Action
- Target record
- Timestamp
- Relevant change information

Sensitive information such as passwords and authentication tokens must never be stored in audit logs.

---

# 7. Non-Functional Requirements Review

The existing NFR document should be supplemented with measurable targets before production release.

The following are proposed initial engineering targets, subject to validation through testing:

| Area | Proposed Target |
|---|---|
| Normal API Response | 95% of requests under 500 ms |
| Dashboard Loading | Under 3 seconds under agreed test conditions |
| Availability | 99.5% monthly target |
| Tenant Isolation | No unauthorized cross-tenant access |
| Data Integrity | No duplicate financial posting from retry requests |
| Security | All critical security tests must pass |
| Backup | Daily automated backup |
| Recovery | Recovery procedure tested before production |
| Responsive Design | Desktop, tablet and mobile support |

Performance targets must be evaluated under documented test conditions and representative workloads.

---

# 8. MVP Scope Confirmation

The following modules remain within the initial MVP:

1. Authentication & Company Onboarding
2. Multi-Tenant Architecture
3. User Roles & Permissions
4. Product Management
5. Inventory Management
6. Purchase Management
7. POS & Sales
8. Customer Management
9. Supplier Management
10. Basic Accounting & Expenses
11. Branch Management
12. Dashboard & Essential Reports
13. Subscription Management
14. Platform Super Admin

Advanced accounting, native mobile applications, AI forecasting, automated payroll, and direct payment gateway integrations remain outside the initial MVP.

---

# 9. Review Findings

## 9.1 Confirmed

- Project identity: LenDen.
- Product type: Multi-Tenant SaaS ERP & POS.
- Target market: Retail & Wholesale.
- Database architecture: Shared Database + Shared Schema.
- Negative stock: Not allowed.
- Warehouse structure: Multiple Warehouses per Branch.
- MVP payment methods: Cash, bKash, Nagad, Bank.
- MVP accounting: Basic Income, Expense, Due & Cash Summary.
- Trial expiry: Read-only + Billing Access.
- Trial duration: 14 days.

## 9.2 Remaining Work Before Phase 01 Approval

- Align the existing Business Rules with the confirmed decisions.
- Align the FRS with the confirmed payment and inventory rules.
- Align the MVP document with the final subscription policy.
- Review permission coverage for all critical operations.
- Complete the database design requirements.
- Obtain final requirements approval.

---

# 10. Phase 02 Readiness

The following activities will begin only after Phase 01 receives final approval:

**Phase 02: UI/UX Design with Figma**

Planned design areas:

- Brand identity and design system.
- Login and registration.
- Company onboarding.
- Dashboard.
- Sidebar and navigation.
- Product management.
- Inventory management.
- Purchase management.
- POS interface.
- Customer and supplier management.
- Accounting and expenses.
- Reports.
- Subscription and billing.
- Platform Super Admin.

All designs must reflect the approved business workflows and permission structure.

---

# 11. Document Status

| Item | Details |
|---|---|
| Document | Requirements Review Report |
| Project | LenDen ERP |
| Version | 1.0 |
| Status | Draft - Pending Final Approval |
| Owner | LenDen ERP Project Team |
| Last Updated | 28 December 2026 |

---

**End of Document**
