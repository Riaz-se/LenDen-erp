# LenDen ERP — User Roles & Permission Matrix

**Document Version:** 2.0  
**Project:** LenDen ERP  
**Phase:** 01 — Project Planning & Requirements  
**Task:** User Roles & Permission Matrix  
**Status:** Updated Specification

---

## 1. Permission Architecture

LenDen ERP will use Role-Based Access Control (RBAC).

The permission architecture will support:

- Role-based access control.
- Module-level permissions.
- Action-level permissions.
- Company-level tenant isolation.
- Branch-level data restrictions.
- Warehouse-level inventory access restrictions.
- Custom roles and permissions.
- Employee-specific permission overrides.
- Approval workflows.
- Financial transaction authorization.
- Stock movement authorization.
- Activity and audit logging.
- API-level permission enforcement.

### 1.1 Permission Scope

Permissions will be evaluated at the following levels:

1. **Platform Level:** Access to SaaS platform administration.
2. **Company Level:** Access to a specific tenant company's resources.
3. **Branch Level:** Access restricted to assigned branches.
4. **Warehouse Level:** Access restricted to assigned warehouses.
5. **Record Level:** Access to specific records according to assigned permissions.

A user must not access data outside their authorized scope, even when directly accessing an API endpoint.

## 2. Permission Types

| Permission | Code | Description |
|---|---|---|
| View | V | View records and information |
| Create | C | Create new records |
| Update | U | Modify existing records |
| Delete | D | Delete permitted non-transactional records |
| Approve | A | Approve authorized operations |
| Export | E | Export reports and records |
| Manage | M | Manage module configuration and access |
| Record Payment | P | Record authorized payments |
| Refund | R | Process authorized refunds |
| Void | X | Void eligible transactions using controlled reversal |
| Transfer | T | Initiate or process stock transfers |
| Adjust | J | Perform authorized stock or financial adjustments |

**Important Rules:**

- Financial transactions and stock movements must not be directly deleted.
- Posted transactions must be corrected through void, reversal or adjustment operations.
- Refunds and financial corrections must follow authorization rules.
- Permission to create a transaction does not automatically grant permission to approve it.
- Manage permission does not override tenant isolation or platform-level security restrictions.

## 3. User Roles

### 3.1 Platform Super Admin

Platform-level administrator responsible for managing the SaaS platform.

Responsibilities:

- Manage tenant companies.
- Manage subscription plans.
- Monitor subscription status.
- Activate, suspend or reactivate tenant accounts according to platform policy.
- Manage platform-level configuration.
- Monitor platform-wide system health.
- Access platform-level audit logs.
- Manage authorized platform administrators.

Restrictions:

- Does not automatically receive access to tenant financial or transactional records.
- Cannot directly modify tenant business transactions.
- Tenant data access for support purposes must require explicit authorization and be audit-logged.
- Must not bypass tenant isolation.
- Cannot use platform-level permissions as a substitute for company-level permissions.

### 3.2 Business Owner

Responsibilities:

- Full administrative control over their own company.
- Manage company settings and branches.
- Manage warehouses.
- Manage employees and permissions.
- Access company-wide reports and financial information.
- Manage subscription and billing.
- Approve critical business operations.
- Configure approval limits and company policies.

Restrictions:

- Access is limited to their own company.
- Cannot access another tenant's data.
- Critical financial and stock operations must remain auditable.

### 3.3 Business Admin

Responsibilities:

- Manage daily business operations.
- Manage products, customers and suppliers.
- Manage employees according to assigned authority.
- Manage operational settings.
- Access authorized operational reports.
- Coordinate branch operations.

Restrictions:

- Subscription ownership and billing control remain restricted unless explicitly authorized.
- Sensitive financial operations may require Business Owner approval.
- Cannot access platform administration.

### 3.4 Branch Manager

Responsibilities:

- Manage assigned branch operations.
- Monitor branch sales and inventory.
- Supervise branch employees.
- Manage assigned branch warehouses.
- Initiate authorized stock adjustments and transfers.
- Review branch-level purchases and expenses.
- Access authorized branch reports.

Restrictions:

- Cannot access unassigned branches.
- Cannot manage company-wide settings unless authorized.
- Cannot independently approve operations beyond assigned approval limits.

### 3.5 Salesperson / Cashier

Responsibilities:

- Operate POS.
- Create sales transactions.
- Record authorized customer payments.
- Manage permitted customer information.
- View permitted sales history.
- Process sales according to assigned payment and discount limits.

Restrictions:

- Cannot approve their own refunds or sensitive sales corrections.
- Cannot independently perform unauthorized financial adjustments.
- Cannot access inventory adjustment or stock transfer controls.
- Cannot view restricted financial reports.

### 3.6 Inventory Manager

Responsibilities:

- Manage product inventory.
- Monitor stock levels.
- Manage assigned warehouses.
- Record stock adjustments.
- Initiate and process authorized stock transfers.
- Track stock movement history.
- Manage stock counts and reconciliation.

Restrictions:

- Cannot directly delete stock movement records.
- Large stock adjustments may require approval.
- Cannot access unauthorized financial operations.

### 3.7 Purchase Manager

Responsibilities:

- Manage suppliers.
- Create purchase orders.
- Receive purchased goods.
- Manage partial purchase receiving.
- Track purchase history.
- Manage supplier-related records.
- Record purchase-related information.

Restrictions:

- Cannot independently approve purchases beyond assigned limits.
- Cannot make unauthorized supplier payments.
- Cannot directly modify historical posted purchase transactions.

### 3.8 Accountant

Responsibilities:

- Manage authorized financial records.
- Record customer and supplier payments.
- Record expenses.
- Monitor income, expenses and outstanding dues.
- Manage authorized financial adjustments.
- Access financial reports.
- Reconcile recorded payment information.

Restrictions:

- Cannot access unauthorized stock management operations.
- Cannot approve their own sensitive financial adjustments where separation of duties applies.
- Cannot modify or delete historical posted transactions directly.

### 3.9 General Staff

Responsibilities:

- Access assigned modules.
- Perform assigned operational tasks.
- View permitted information.
- Work within assigned branch and warehouse restrictions.

Restrictions:

- No elevated permissions by default.
- Cannot perform sensitive financial or inventory operations unless explicitly authorized.

## 4. Permission Matrix

### 4.1 Legend

| Code | Meaning |
|---|---|
| V | View |
| C | Create |
| U | Update |
| D | Delete permitted non-transactional records |
| A | Approve |
| E | Export |
| M | Manage |
| P | Record Payment |
| R | Refund |
| X | Void |
| T | Transfer |
| J | Adjust |
| Limited | Restricted permissions |
| Assigned | Only explicitly assigned permissions |
| — | No default access |

**All** means all permitted actions within the user's authorized scope, subject to security rules and approval requirements.

### 4.2 Main Permission Matrix

| Module | Platform Super Admin | Owner | Business Admin | Branch Manager | Cashier | Inventory Manager | Purchase Manager | Accountant | General Staff |
|---|---|---|---|---|---|---|---|---|---|
| Platform Dashboard | All | — | — | — | — | — | — | — | — |
| Tenant Management | M | — | — | — | — | — | — | — | — |
| Subscription Plans | M | — | — | — | — | — | — | — | — |
| Company Dashboard | — | All | All | V | V | V | V | V | Assigned |
| Products | — | All | All | VCU | V | VCU | V | V | Assigned |
| POS & Sales | — | All | All | VCUA | VCP | V | V | V | Assigned |
| Inventory | — | All | All | VCUAJT | V | VCUAJT | V | V | Assigned |
| Purchase | — | All | All | VCA | — | V | VCUA | V | Assigned |
| Customers | — | All | All | VCU | VCU | V | V | V | Assigned |
| Suppliers | — | All | All | V | V | V | VCU | V | Assigned |
| Accounting | — | All | Limited | V | — | — | V | VCUAPJ | Assigned |
| Expenses | — | All | Limited | VCA | — | — | V | VCUAPJ | Assigned |
| Employees | — | M | M | V | — | — | — | — | — |
| Branches | — | M | M | V | — | — | — | — | — |
| Warehouses | — | M | M | VCU | — | VCU | V | — | — |
| Reports | Platform Only | All | VE | VE | V | VE | VE | VE | Assigned |
| Settings | Platform Only | M | Limited | Limited | — | — | — | — | — |
| Subscription & Billing | M | M | V | — | — | — | — | V | — |
| Audit Logs | Platform Only | V | V | Limited | — | Limited | Limited | Limited | — |

**Note:** Platform Super Admin permissions in this matrix apply only to platform-level resources. They do not grant automatic access to tenant-level business data.

### 4.3 Detailed Stock Permissions

| Operation | Owner | Business Admin | Branch Manager | Inventory Manager | Cashier | General Staff |
|---|---|---|---|---|---|---|
| View Stock | All | All | V | V | V | Assigned |
| Create Stock Adjustment | J | J | J | J | — | Assigned |
| Approve Stock Adjustment | A | A | A | Limited | — | — |
| Initiate Stock Transfer | T | T | T | T | — | — |
| Approve Stock Transfer | A | A | A | Limited | — | — |
| Receive Stock Transfer | T | T | T | T | — | — |
| View Stock Movement History | All | All | V | V | — | Assigned |
| Export Stock Reports | E | E | E | E | — | Assigned |

**Stock Rules:**

- Stock adjustments must create corresponding StockMovement records.
- Stock transfers must record source and destination warehouses.
- A transfer must not silently increase or decrease inventory.
- Stock availability must be validated before completing a transfer.
- Negative stock is prohibited.
- Approval requirements must follow company-configured limits.

### 4.4 Detailed Sales, Return and Refund Permissions

| Operation | Owner | Business Admin | Branch Manager | Cashier | Accountant |
|---|---|---|---|---|---|
| Create Sale | C | C | C | C | V |
| View Sales | V | V | V | V | V |
| Record Full Payment | P | P | P | P | P |
| Record Partial Payment | P | P | P | P | P |
| Create Sales Return Request | C | C | C | C | V |
| Approve Sales Return | A | A | Limited | — | Limited |
| Process Refund | R | Limited | Limited | — | R |
| Void Eligible Sale | X | X | Limited | — | Limited |
| Apply Financial Adjustment | J | Limited | Limited | — | J |
| Export Sales Reports | E | E | E | — | E |

**Sales Rules:**

- Cashiers may create return requests but cannot independently approve sensitive refunds.
- Refund authority must be configurable by role and approval limit.
- A completed return must update stock and financial records appropriately.
- Partial refunds must be supported where permitted.
- Posted sales transactions must not be directly deleted.
- All voids, returns and refunds must be audit-logged.

### 4.5 Detailed Payment and Financial Permissions

| Operation | Owner | Business Admin | Branch Manager | Cashier | Purchase Manager | Accountant |
|---|---|---|---|---|---|---|
| Record Customer Payment | P | P | P | P | — | P |
| Record Supplier Payment | P | Limited | Limited | — | Limited | P |
| Record Partial Payment | P | P | P | P | Limited | P |
| View Customer Due | V | V | V | Limited | — | V |
| View Supplier Due | V | V | V | — | V | V |
| Create Expense | C | C | C | — | — | C |
| Approve Expense | A | A | Limited | — | — | Limited |
| Financial Adjustment | J | Limited | — | — | — | J |
| Export Financial Reports | E | E | Limited | — | — | E |

**Financial Rules:**

- Partial and multiple payments must be supported.
- Every payment must maintain a traceable transaction history.
- Financial adjustments must include a reason and audit record.
- Users must not approve their own restricted financial operations where separation of duties is required.
- Payment recording does not automatically grant refund or financial adjustment permission.

## 5. Branch and Warehouse Access Restrictions

### 5.1 Branch-Level Access

- Business Owner and authorized Business Admin may access all company branches.
- Branch Managers may access only assigned branches.
- Branch employees may access only their assigned branch.
- Sales, purchase, expense and inventory records must respect branch restrictions.
- Cross-branch operations require explicit permission.
- Users must not access another branch's records by changing URL parameters or API identifiers.

### 5.2 Warehouse-Level Access

- A branch may contain multiple warehouses.
- Inventory Managers may be assigned to specific warehouses.
- Stock visibility and stock operations must respect warehouse assignments.
- Stock transfers require access to both the source and destination warehouses, or an explicitly authorized transfer workflow.
- Warehouse restrictions must be enforced at the backend/API level.

## 6. Subscription and Billing Permissions

### 6.1 Platform-Level Subscription Management

Platform Super Admin may:

- Create and manage subscription plans.
- Configure plan features and limits.
- Monitor tenant subscription status.
- Suspend or reactivate subscriptions according to platform policy.
- Review subscription payment records.

### 6.2 Company-Level Subscription Management

Business Owner may:

- View current subscription details.
- Start or manage subscription renewal.
- View billing history.
- Review payment status.
- Access subscription-related invoices.
- Manage company subscription settings.

Business Admin may receive read-only subscription access if authorized.

Other employees must not manage company subscriptions by default.

### 6.3 Trial and Expiry Restrictions

- The 14-day free trial starts after company onboarding is complete.
- After trial expiry, normal write operations are restricted.
- Business Owner retains access to billing and subscription management.
- Historical business records remain accessible in read-only mode according to the trial expiry policy.
- Verified subscription payment restores normal access.
- Platform Super Admin may manage subscription status according to platform policy.

## 7. Audit Log Permissions

Audit logs must capture important activities, including:

- Login and authentication events.
- User and permission changes.
- Product and inventory changes.
- Stock adjustments and transfers.
- Sales, returns and refunds.
- Purchase and supplier payment activities.
- Expense and financial adjustments.
- Branch and warehouse configuration changes.
- Subscription and billing changes.
- Administrative actions.

### 7.1 Audit Log Access Matrix

| Role | Audit Log Access |
|---|---|
| Platform Super Admin | Platform-level audit logs |
| Business Owner | All company audit logs |
| Business Admin | Authorized company operational logs |
| Branch Manager | Assigned branch-related logs |
| Inventory Manager | Assigned inventory-related logs |
| Purchase Manager | Assigned purchase-related logs |
| Accountant | Authorized financial-related logs |
| Cashier | No default access |
| General Staff | No default access |

### 7.2 Audit Log Security

- Audit logs must be protected against unauthorized modification.
- Users must not delete their own activity history.
- Sensitive changes must retain previous and updated values where applicable.
- Audit log access and exports must themselves be recorded.
- Tenant and branch restrictions must apply to audit log queries.

## 8. Security Rules

### 8.1 Tenant Isolation

Every company must access only its own business data.

All tenant-specific records must be associated with the correct company context.

### 8.2 Branch and Warehouse Isolation

Users must access only assigned branches and warehouses unless broader access is explicitly granted.

### 8.3 Financial Security

Sensitive financial operations may require approval from an authorized role.

### 8.4 Stock Integrity

- Negative stock is prohibited.
- Stock changes must be traceable.
- Stock adjustments and transfers must create stock movement records.
- Concurrent stock operations must be validated to prevent overselling.

### 8.5 Transaction Integrity

- Posted financial transactions must not be directly deleted.
- Corrections must use controlled reversal or adjustment workflows.
- Duplicate transaction submission must be prevented.
- Payment and refund records must maintain a consistent history.

### 8.6 Platform Separation

Platform Super Admin and Business Owner must have separate permission scopes.

Platform-level access must never automatically grant tenant-level transaction access.

### 8.7 Custom Permissions

Authorized company administrators may:

- Create custom roles.
- Assign module-level permissions.
- Assign action-level permissions.
- Restrict users to specific branches.
- Restrict users to specific warehouses.
- Configure employee-specific permission overrides.

Custom permissions must not bypass mandatory security rules.

## 9. Approval Workflow

The following operations should support configurable approval workflows:

- High-value expenses.
- Large stock adjustments.
- Stock transfers.
- Purchase approvals.
- Sales returns.
- Customer refunds.
- Supplier payments.
- Financial corrections.
- Sensitive employee permission changes.
- Critical company setting changes.

### 9.1 Approval Rules

- Approval limits must be configurable by company policy.
- Approval authority must be configurable by role.
- Users must not approve restricted operations beyond their assigned limits.
- Separation of duties must be supported.
- Every approval or rejection must be audit-logged.
- Rejected operations must retain their history and rejection reason.

## 10. Permission Enforcement Requirements

Permissions must be enforced consistently across:

- Django views and business logic.
- Django REST Framework APIs.
- Database querysets.
- Background tasks.
- Export and reporting operations.
- File and document access.
- Frontend navigation and controls.

**Important:** Hiding a button or menu item in the frontend is not sufficient security. Backend authorization is mandatory.

## 11. Future Implementation Requirements

- Role and permission management.
- Custom role creation.
- Employee-specific permission overrides.
- Branch-based access restrictions.
- Warehouse-based access restrictions.
- Approval workflow engine.
- Approval limits and separation of duties.
- Audit log management.
- Financial authorization controls.
- Stock movement authorization.
- Secure API permission enforcement.
- Automated permission and tenant-isolation tests.

## 12. Document Status

**Version:** 2.0  
**Status:** Updated specification aligned with confirmed architecture decisions.  
**Next Task:** Review and align Non-Functional Requirements (NFR).
