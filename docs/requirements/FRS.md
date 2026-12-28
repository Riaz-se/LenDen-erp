# LenDen ERP — Functional Requirements Specification (FRS)

**Document Version:** 1.0  
**Project:** LenDen ERP  
**Phase:** 01 — Project Planning & Requirements  
**Task:** Functional Requirements Specification  
**Status:** Initial Specification

---

## 1. Introduction

### 1.1 Purpose

This document defines the functional requirements of LenDen ERP, an enterprise inventory and POS management platform designed for retail and wholesale businesses.

It describes how each module and feature of the system should operate.

### 1.2 Project Scope

LenDen ERP will provide an integrated business management solution covering:

- Authentication and Registration
- Company and Branch Management
- Dashboard and Analytics
- Product Management
- POS and Sales Management
- Inventory Management
- Purchase Management
- Customer Management
- Supplier Management
- Accounting and Expenses
- Employee Management
- Reports and Analytics
- Subscription Management
- System Settings and Notifications

### 1.3 System Architecture

- Multi-Tenant SaaS Architecture
- Role-Based Access Control (RBAC)
- Company-Level Data Isolation
- Branch-Level Access Control
- Centralized Business Management

---

## 2. Authentication & Registration

**Module ID:** AUTH

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-AUTH-001 | Business Owner can register a new account. |
| FR-AUTH-002 | Email verification must be supported. |
| FR-AUTH-003 | Users can log in using email and password. |
| FR-AUTH-004 | Users can reset forgotten passwords. |
| FR-AUTH-005 | Users can securely log out. |
| FR-AUTH-006 | Business Owners and authorized administrators can invite employees. |
| FR-AUTH-007 | User access must be controlled by assigned roles and permissions. |
| FR-AUTH-008 | Unauthorized login attempts must be monitored and restricted. |
| FR-AUTH-009 | User account activation and deactivation must be supported. |
| FR-AUTH-010 | Session management must be implemented. |

### Business Rules

- Passwords must be securely hashed.
- Every employee account must be associated with a company.
- Inactive or suspended users cannot access protected modules.
- Users cannot access another company's account or information.

---

## 3. Company & Branch Management

**Module ID:** COMP

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-COMP-001 | Business Owners can create a company profile. |
| FR-COMP-002 | Company name, logo, address, phone and email must be stored. |
| FR-COMP-003 | A company can create multiple branches. |
| FR-COMP-004 | Each branch must have separate contact and address information. |
| FR-COMP-005 | Authorized users can assign branch managers. |
| FR-COMP-006 | Employees can be assigned to specific branches. |
| FR-COMP-007 | Branch-wise sales and inventory information must be available. |
| FR-COMP-008 | Authorized users can update company information. |
| FR-COMP-009 | Branch activation and deactivation must be supported. |
| FR-COMP-010 | Each company must have a unique tenant identity. |

### Business Rules

- Every company must have a unique tenant identity.
- Each branch must belong to one company.
- The first or main branch must be created during onboarding.
- Deactivating a branch must not delete its historical transactions.

---

## 4. Dashboard & Analytics

**Module ID:** DASH

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-DASH-001 | Display total sales. |
| FR-DASH-002 | Display total purchases. |
| FR-DASH-003 | Display total products and stock summary. |
| FR-DASH-004 | Display customer and supplier summaries. |
| FR-DASH-005 | Display daily, weekly and monthly sales charts. |
| FR-DASH-006 | Display low-stock alerts. |
| FR-DASH-007 | Display recent business transactions. |
| FR-DASH-008 | Display branch-wise business summaries. |
| FR-DASH-009 | Support date-range filtering. |
| FR-DASH-010 | Display dashboard widgets according to user permissions. |

### Business Rules

- Dashboard information must be retrieved from authorized company data.
- Branch-based users can only view permitted branch information.
- Dashboard figures must reflect the latest available transaction data.

---

## 5. Product Management

**Module ID:** PROD

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-PROD-001 | Authorized users can create products. |
| FR-PROD-002 | Store product name, SKU, barcode and description. |
| FR-PROD-003 | Create and manage product categories. |
| FR-PROD-004 | Set purchase and selling prices. |
| FR-PROD-005 | Upload product images. |
| FR-PROD-006 | Define product units of measurement. |
| FR-PROD-007 | Support separate retail and wholesale prices. |
| FR-PROD-008 | Search and filter products. |
| FR-PROD-009 | Activate and deactivate products. |
| FR-PROD-010 | Identify products using barcode scanning. |
| FR-PROD-011 | Support product variations where applicable. |
| FR-PROD-012 | Import and export product information. |

### Business Rules

- SKU must be unique within a company.
- Product records must belong to a specific tenant.
- Stock quantities must be maintained through inventory records.
- Products with historical transactions should be archived instead of permanently deleted.

---

## 6. POS & Sales Management

**Module ID:** POS

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-POS-001 | Search and add products to the POS cart. |
| FR-POS-002 | Add products using barcode scanning. |
| FR-POS-003 | Modify product quantity in the cart. |
| FR-POS-004 | Apply authorized discounts. |
| FR-POS-005 | Calculate applicable VAT and taxes. |
| FR-POS-006 | Support cash, card and mobile banking payments. |
| FR-POS-007 | Support partial and due payments. |
| FR-POS-008 | Generate sales invoices. |
| FR-POS-009 | Select existing or create new customers. |
| FR-POS-010 | Process sales returns and refunds. |
| FR-POS-011 | Display sales transaction history. |
| FR-POS-012 | Automatically update inventory after completed sales. |
| FR-POS-013 | Support retail and wholesale sales. |
| FR-POS-014 | Print or download sales invoices. |

### Business Rules

- Every sale must have a unique invoice number.
- Sales and related stock movements must be processed safely within a database transaction.
- Insufficient stock must prevent sales unless an authorized backorder policy is enabled.
- Sales returns must create corresponding stock and financial adjustments.
- Payment status must reflect the amount paid and outstanding balance.

---

## 7. Inventory Management

**Module ID:** INV

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-INV-001 | Display branch-wise stock quantities. |
| FR-INV-002 | Create and manage warehouses. |
| FR-INV-003 | Record stock-in and stock-out operations. |
| FR-INV-004 | Transfer stock between branches and warehouses. |
| FR-INV-005 | Perform authorized stock adjustments. |
| FR-INV-006 | Configure minimum stock thresholds. |
| FR-INV-007 | Maintain stock movement history. |
| FR-INV-008 | Perform physical stock counts. |
| FR-INV-009 | Track damaged and expired stock. |
| FR-INV-010 | Generate inventory valuation reports. |
| FR-INV-011 | Display low-stock alerts. |
| FR-INV-012 | Track stock by product and location. |

### Business Rules

- Every stock movement must have a reference record.
- Stock quantity changes must be traceable.
- Stock transfers must record both source and destination.
- Stock adjustments must require appropriate permissions.
- Historical stock movements must not be directly deleted.

---

## 8. Purchase Management

**Module ID:** PUR

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-PUR-001 | Create purchase orders. |
| FR-PUR-002 | Select suppliers for purchase orders. |
| FR-PUR-003 | Add multiple products to purchase orders. |
| FR-PUR-004 | Define purchase prices and quantities. |
| FR-PUR-005 | Support purchase approval workflows. |
| FR-PUR-006 | Record received goods. |
| FR-PUR-007 | Support partial goods receiving. |
| FR-PUR-008 | Store purchase invoices. |
| FR-PUR-009 | Track supplier payments and outstanding balances. |
| FR-PUR-010 | Process purchase returns. |
| FR-PUR-011 | Display purchase history. |

### Business Rules

- Creating a purchase order must not automatically increase stock.
- Stock must increase when goods are received.
- Partial receiving must increase stock only by the received quantity.
- Purchase transactions must be associated with the relevant company and branch.
- Purchase approval must follow assigned permissions.

---

## 9. Customer Management

**Module ID:** CUST

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-CUST-001 | Create customer records. |
| FR-CUST-002 | Store customer name, phone, email and address. |
| FR-CUST-003 | Define customer types such as retail and wholesale. |
| FR-CUST-004 | Display customer purchase history. |
| FR-CUST-005 | Display customer outstanding balances. |
| FR-CUST-006 | Record customer payments. |
| FR-CUST-007 | Search and filter customers. |
| FR-CUST-008 | Update customer information. |
| FR-CUST-009 | Generate customer statements. |

### Business Rules

- Customer records must be company-specific.
- Customer purchase and payment history must be maintained.
- Customer balances must be calculated from relevant transactions.

---

## 10. Supplier Management

**Module ID:** SUP

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-SUP-001 | Create supplier records. |
| FR-SUP-002 | Store supplier name, phone, email and address. |
| FR-SUP-003 | Display supplier purchase history. |
| FR-SUP-004 | Display supplier outstanding balances. |
| FR-SUP-005 | Record supplier payments. |
| FR-SUP-006 | Search and filter suppliers. |
| FR-SUP-007 | Update supplier information. |
| FR-SUP-008 | Generate supplier statements. |

### Business Rules

- Supplier records must be company-specific.
- Supplier payment history must be maintained.
- Supplier balances must be linked to purchase and payment records.

---

## 11. Accounting & Expenses

**Module ID:** ACC

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-ACC-001 | Record business income. |
| FR-ACC-002 | Create and manage expense categories. |
| FR-ACC-003 | Record business expenses. |
| FR-ACC-004 | Record customer payments. |
| FR-ACC-005 | Record supplier payments. |
| FR-ACC-006 | Manage cash and bank accounts. |
| FR-ACC-007 | Display daily cash summaries. |
| FR-ACC-008 | Generate profit and loss reports. |
| FR-ACC-009 | Generate receivable and payable reports. |
| FR-ACC-010 | Display financial transaction history. |
| FR-ACC-011 | Support financial adjustments. |

### Business Rules

- Financial transactions must maintain audit history.
- Posted financial transactions must not be directly deleted.
- Corrections must use reversal or adjustment operations.
- Sales revenue and actual cash received must be tracked separately.
- Financial operations must respect user permissions and approval limits.

---

## 12. Employee Management

**Module ID:** EMP

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-EMP-001 | Invite employees to the company. |
| FR-EMP-002 | Create employee profiles. |
| FR-EMP-003 | Assign roles to employees. |
| FR-EMP-004 | Assign employees to branches. |
| FR-EMP-005 | Manage employee permissions. |
| FR-EMP-006 | Activate or deactivate employee accounts. |
| FR-EMP-007 | Display employee activity history. |
| FR-EMP-008 | Search and filter employees. |
| FR-EMP-009 | Support custom roles where authorized. |

### Business Rules

- Every employee must belong to a company.
- Employees must only access assigned modules and permitted data.
- Business Owner accounts must be protected from unauthorized deactivation.
- Permission changes must be recorded in audit logs.

---

## 13. Branch Management

**Module ID:** BR

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-BR-001 | Create new branches. |
| FR-BR-002 | Update branch information. |
| FR-BR-003 | Assign branch managers. |
| FR-BR-004 | Display branch-wise inventory. |
| FR-BR-005 | Generate branch-wise sales reports. |
| FR-BR-006 | Manage inter-branch stock transfers. |
| FR-BR-007 | Activate and deactivate branches. |

### Business Rules

- Every branch must belong to one company.
- Branch-level access must be enforced.
- Deactivated branches must retain historical records.

---

## 14. Reports & Analytics

**Module ID:** REP

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-REP-001 | Generate sales reports. |
| FR-REP-002 | Generate purchase reports. |
| FR-REP-003 | Generate inventory reports. |
| FR-REP-004 | Generate profit and loss reports. |
| FR-REP-005 | Generate expense reports. |
| FR-REP-006 | Generate customer due reports. |
| FR-REP-007 | Generate supplier due reports. |
| FR-REP-008 | Generate branch performance reports. |
| FR-REP-009 | Filter reports by date range. |
| FR-REP-010 | Export reports to PDF and Excel. |

### Business Rules

- Reports must follow user access permissions.
- Branch-based users must only see authorized branch reports.
- Report exports must be recorded in audit logs.

---

## 15. Subscription Management

**Module ID:** SUB

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-SUB-001 | Activate a 14-day free trial after company registration. |
| FR-SUB-002 | Allow companies to select subscription plans. |
| FR-SUB-003 | Support monthly and yearly subscriptions. |
| FR-SUB-004 | Store subscription start and expiry dates. |
| FR-SUB-005 | Maintain subscription payment history. |
| FR-SUB-006 | Support subscription renewal. |
| FR-SUB-007 | Update subscription status after expiration. |
| FR-SUB-008 | Allow Platform Super Admin to manage subscriptions. |
| FR-SUB-009 | Display subscription status in the dashboard. |
| FR-SUB-010 | Support subscription suspension and reactivation. |

### Business Rules

- New companies receive a 14-day free trial.
- Expired subscriptions must follow the configured access policy.
- Subscription expiration must not delete company data.
- Pricing and plan limits will be defined separately.

---

## 16. System Settings & Notifications

**Module ID:** SET

### Functional Requirements

| ID | Requirement |
|---|---|
| FR-SET-001 | Manage company profile settings. |
| FR-SET-002 | Configure business currency. |
| FR-SET-003 | Configure date and time formats. |
| FR-SET-004 | Customize invoice formats. |
| FR-SET-005 | Configure tax and discount settings. |
| FR-SET-006 | Send low-stock notifications. |
| FR-SET-007 | Send purchase and approval notifications. |
| FR-SET-008 | Send subscription expiry notifications. |
| FR-SET-009 | Manage user notification preferences. |
| FR-SET-010 | Maintain activity and audit logs. |

### Business Rules

- Settings must be company-specific where applicable.
- Sensitive settings require authorized permissions.
- Email and in-app notifications should be supported initially.

---

## 17. Global Business Rules

1. All business data must be isolated by tenant.
2. Branch-based access must be enforced on the server.
3. Every important transaction must have a unique reference.
4. Stock changes must be traceable through Stock Movement records.
5. Financial corrections must preserve transaction history.
6. User permissions must be validated on the backend.
7. Important operations must generate audit records.
8. Critical operations must support database transactions.
9. Historical records must remain accessible according to retention policy.
10. Date, currency and tax calculations must follow company settings.

---

## 18. Future Enhancements

- Mobile Application.
- Advanced Barcode and QR Integration.
- Accounting Software Integrations.
- E-commerce Integration.
- Multi-Currency Support.
- Advanced Business Intelligence.
- Automated Notifications.
- AI-Powered Business Insights.

---

## 19. Document Status

**Version:** 1.0  
**Status:** Initial Functional Requirements Specification.  
**Next Task:** Non-Functional Requirements Specification (NFR).
