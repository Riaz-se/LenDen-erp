# LenDen ERP — User Roles & Permission Matrix

**Document Version:** 1.0  
**Project:** LenDen ERP  
**Phase:** 01 — Project Planning & Requirements  
**Task:** User Roles & Permission Matrix  
**Status:** Initial Specification

---

## 1. Permission Architecture

LenDen ERP will use Role-Based Access Control (RBAC).

The permission system will support:

- Role-based access control.
- Module-level permissions.
- Action-level permissions.
- Company-level tenant isolation.
- Branch-level data restrictions.
- Custom permissions for authorized users.
- Approval workflows.
- Activity and audit logging.

## 2. Permission Types

| Permission | Description |
|---|---|
| View | View records and information |
| Create | Create new records |
| Update | Modify existing records |
| Delete | Delete permitted records |
| Approve | Approve authorized operations |
| Export | Export reports and records |
| Manage | Manage module configuration and access |

**Important:** Financial transactions and stock movements must not be directly deleted. Use void, reversal or adjustment operations with audit records.

## 3. User Roles

### 3.1 Platform Super Admin
- Manage the SaaS platform.
- Manage tenant companies.
- Manage subscription plans.
- Monitor subscription status.
- Manage platform-level settings.
- Monitor system activity and audit logs.

Platform Super Admin does not automatically receive access to tenant financial or transactional data.

### 3.2 Business Owner
- Full administrative control over their company.
- Manage company settings and branches.
- Manage employees and permissions.
- Access business reports and financial information.
- Manage subscription and billing.
- Approve critical business operations.

### 3.3 Business Admin
- Manage daily business operations.
- Manage products, customers and suppliers.
- Manage employees according to assigned authority.
- Access operational reports.
- Manage authorized company settings.

Subscription ownership and sensitive financial actions remain restricted.

### 3.4 Branch Manager
- Manage assigned branch operations.
- Monitor branch sales and inventory.
- Supervise branch employees.
- Handle branch-level stock operations.
- Access authorized branch reports.

### 3.5 Salesperson / Cashier
- Operate POS.
- Create sales transactions.
- Process authorized payments.
- Manage customer information within assigned permissions.
- View permitted sales history.

### 3.6 Inventory Manager
- Manage product inventory.
- Monitor stock levels.
- Record stock adjustments.
- Manage stock transfers.
- Track stock movement history.

### 3.7 Purchase Manager
- Manage suppliers.
- Create purchase orders.
- Receive purchased goods.
- Track purchase history.
- Manage supplier-related records.

### 3.8 Accountant
- Manage authorized financial records.
- Record expenses and payments.
- Monitor income and expenses.
- Manage financial reports.
- Access accounting information.

### 3.9 General Staff
- Access only assigned modules.
- Perform assigned operational tasks.
- View permitted information.
- No elevated permission by default.

## 4. Permission Matrix

Legend:

- V = View
- C = Create
- U = Update
- D = Delete
- A = Approve
- E = Export
- M = Manage
- All = All authorized module permissions
- Limited = Restricted permissions
- — = No default access

| Module | Owner | Admin | Branch Manager | Cashier | Inventory Manager | Purchase Manager | Accountant | General Staff |
|---|---|---|---|---|---|---|---|---|
| Dashboard | All | All | V | V | V | V | V | Assigned |
| Products | All | All | VCU | V | VCU | V | V | Assigned |
| POS & Sales | All | All | VCUA | VCU | V | V | V | Assigned |
| Inventory | All | All | VCUA | V | VCUA | V | V | Assigned |
| Purchase | All | All | VCUA | — | V | VCUA | V | Assigned |
| Customers | All | All | VCU | VCU | V | V | V | Assigned |
| Suppliers | All | All | V | V | V | VCU | V | Assigned |
| Accounting | All | All | V | — | — | V | VCUA | Assigned |
| Expenses | All | All | VCA | — | — | V | VCUA | Assigned |
| Employees | M | M | V | — | — | — | — | — |
| Branches | M | M | V | — | — | — | — | — |
| Reports | All | All | VE | V | VE | VE | VE | Assigned |
| Settings | M | M | Limited | — | — | — | — | — |
| Subscription | M | V | — | — | — | — | V | — |

This matrix represents the initial default permissions. Detailed permissions will be configurable during implementation.

## 5. Security Rules

### 5.1 Tenant Isolation
Every company must access only its own business data.

### 5.2 Branch-Level Access
Branch-based employees must access only their assigned branches.

### 5.3 Financial Security
Sensitive financial operations may require approval from an authorized role.

### 5.4 Stock Audit
Stock adjustments, transfers and corrections must create stock movement records.

### 5.5 Audit Logging
Important operations must record:
- User
- Action
- Timestamp
- Affected record
- Previous and updated values where applicable

### 5.6 Platform Separation
Platform Super Admin and Business Owner must have separate permission scopes.

### 5.7 Custom Permissions
Authorized company administrators may assign additional permissions to employees.

## 6. Approval Workflow

The following operations should support approval workflows:

- High-value expenses.
- Large stock adjustments.
- Stock transfers.
- Purchase approvals.
- Sales returns and refunds.
- Financial corrections.
- Sensitive employee permission changes.

Approval limits will be configurable by company policy.

## 7. Future Implementation Requirements

- Role and permission management.
- Custom role creation.
- Employee-specific permission overrides.
- Branch-based access restrictions.
- Approval workflow engine.
- Audit log management.
- Secure API permission enforcement.
- Automated permission tests.

## 8. Document Status

**Version:** 1.0  
**Status:** Initial specification for review.  
**Next Task:** Functional Requirements Specification.
