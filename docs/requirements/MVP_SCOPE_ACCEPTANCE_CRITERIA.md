# LenDen ERP
# MVP Scope & Acceptance Criteria

**Project Name:** LenDen ERP  
**Document Name:** MVP Scope & Acceptance Criteria  
**Version:** 1.0  
**Status:** Initial Draft  
**Last Updated:** 28 December 2026

---

# 1. Introduction

## 1.1 Purpose

This document defines the Minimum Viable Product (MVP) scope and acceptance criteria for LenDen ERP.

It identifies the essential features required for the first usable release and establishes conditions for determining whether those features are complete.

## 1.2 MVP Objective

The primary objective is to develop a functional, secure, and user-friendly ERP and POS platform for retail and wholesale businesses.

The first release must allow a business to:

- Register and manage its company.
- Manage employees and permissions.
- Manage products.
- Manage inventory.
- Record purchases.
- Process sales through POS.
- Manage customers and suppliers.
- Track payments and outstanding balances.
- Manage basic expenses.
- Generate essential business reports.
- Manage subscription information.

## 1.3 Target Business Types

- Retail shops.
- Wholesale businesses.
- General stores.
- Small and medium-sized trading businesses.

---

# 2. MVP Development Principles

1. Core business operations must work reliably.
2. Tenant data isolation is mandatory.
3. Security and permission enforcement must be implemented from the beginning.
4. Financial and inventory records must remain consistent.
5. The user interface must be responsive.
6. All critical business operations must be tested.
7. Advanced features should not delay the first usable release.
8. The architecture must support future expansion.

---

# 3. MVP Feature Scope

## 3.1 Authentication & Company Onboarding

**Priority:** P0 - Critical

Included Features:

- Business owner registration.
- Email verification.
- User login and logout.
- Password reset.
- Company registration.
- First branch creation.
- Automatic 14-day free trial.
- Company dashboard access.
- Basic user profile management.

### Acceptance Criteria

- A user can register with valid information.
- Duplicate registrations are handled correctly.
- Email verification is enforced according to the onboarding policy.
- A company is created successfully after onboarding.
- The first branch is created.
- The free trial starts with the correct duration.
- Unauthorized users cannot access protected pages.

---

## 3.2 Multi-Tenant Architecture

**Priority:** P0 - Critical

Included Features:

- Company-based data ownership.
- Tenant identification.
- Tenant-level query restrictions.
- Tenant-specific business records.
- Company-level access restrictions.

### Acceptance Criteria

- Every company-owned record is associated with the correct company.
- Users can only access their own company's records.
- Cross-tenant access attempts are denied.
- Tenant isolation is enforced in backend services and APIs.
- Tenant isolation tests pass.

---

## 3.3 User Roles & Permissions

**Priority:** P0 - Critical

Included Features:

- Business Owner role.
- Business Admin role.
- Branch Manager role.
- Salesperson / Cashier role.
- Inventory Manager role.
- Purchase Manager role.
- Accountant role.
- General Staff role.
- Basic branch-level access control.

### Acceptance Criteria

- Authorized administrators can assign roles.
- Users can only access permitted modules.
- Unauthorized create, update, delete, approve, and export actions are rejected.
- Branch restrictions are enforced.
- Deactivated employees cannot access protected operations.

---

## 3.4 Product Management

**Priority:** P0 - Critical

Included Features:

- Create products.
- Update products.
- View products.
- Search and filter products.
- Product categories.
- SKU management.
- Barcode management.
- Purchase price.
- Retail selling price.
- Wholesale selling price.
- Product status management.

### Acceptance Criteria

- Authorized users can create products.
- Required fields are validated.
- Duplicate SKU and barcode values are handled according to company-level uniqueness rules.
- Negative prices are rejected.
- Products can be searched and filtered.
- Historical product information remains available for existing transactions.

---

## 3.5 Inventory Management

**Priority:** P0 - Critical

Included Features:

- Branch-level inventory.
- Warehouse association.
- Current stock overview.
- Stock movement history.
- Stock adjustments.
- Low-stock alerts.
- Out-of-stock alerts.
- Basic stock transfer.

### Acceptance Criteria

- Inventory is maintained separately for applicable branches or warehouses.
- Stock increases and decreases are recorded.
- Every stock-changing operation creates a stock movement record.
- Negative stock is prevented by default.
- Unauthorized users cannot adjust inventory.
- Stock quantities remain consistent with movement records.

---

## 3.6 Purchase Management

**Priority:** P0 - Critical

Included Features:

- Supplier selection.
- Purchase creation.
- Purchase item management.
- Purchase quantity and pricing.
- Purchase receiving.
- Partial receiving.
- Purchase history.
- Supplier payment recording.
- Basic purchase return.

### Acceptance Criteria

- Users can create purchase records.
- Purchase quantities and prices are validated.
- Received quantities update the correct inventory.
- Partial receiving is supported.
- Supplier balances are updated correctly.
- Purchase history remains accessible.

---

## 3.7 POS & Sales Management

**Priority:** P0 - Critical

Included Features:

- POS interface.
- Product search.
- Barcode search.
- Shopping cart.
- Quantity management.
- Customer selection.
- Walk-in customer support.
- Discount handling.
- Cash payment.
- Basic payment recording.
- Sales history.
- Invoice generation.
- Sales return.

### Acceptance Criteria

- Cashiers can add products to the cart.
- Product availability is validated.
- Cart totals are calculated correctly.
- Discounts follow permission rules.
- Payment information is validated.
- Completed sales update inventory.
- Duplicate checkout requests do not create duplicate sales.
- Each completed sale has a unique invoice number.
- Invoice can be viewed and printed.
- Sales returns maintain appropriate financial and inventory records.

---

## 3.8 Customer Management

**Priority:** P1 - High

Included Features:

- Customer creation.
- Customer information management.
- Customer search.
- Customer transaction history.
- Customer payment recording.
- Outstanding balance tracking.
- Basic customer statements.

### Acceptance Criteria

- Authorized users can create and update customers.
- Customer records belong to the correct company.
- Customer payment records are maintained.
- Outstanding balances reflect recorded transactions.
- Customer history is accessible according to permissions.

---

## 3.9 Supplier Management

**Priority:** P1 - High

Included Features:

- Supplier creation.
- Supplier information management.
- Supplier search.
- Supplier purchase history.
- Supplier payment records.
- Outstanding balance tracking.

### Acceptance Criteria

- Authorized users can manage suppliers.
- Supplier records belong to the correct company.
- Supplier transactions remain linked to the supplier.
- Supplier balances update correctly after payments and returns.

---

## 3.10 Accounting & Expense Management

**Priority:** P1 - High

Included Features:

- Expense categories.
- Expense creation.
- Expense updates according to permissions.
- Income recording.
- Expense history.
- Basic financial summary.
- Customer and supplier outstanding balances.

### Acceptance Criteria

- Authorized users can record expenses.
- Expense amounts cannot be negative.
- Expenses are associated with the correct company.
- Financial calculations use decimal precision.
- Financial summaries use consistent transaction data.

---

## 3.11 Branch Management

**Priority:** P1 - High

Included Features:

- First branch creation.
- Additional branch creation.
- Branch information management.
- Branch status management.
- Branch employee assignment.
- Branch-wise sales and inventory overview.

### Acceptance Criteria

- Each branch belongs to the correct company.
- Branch codes are unique within a company.
- Branch-specific permissions are enforced.
- Branch reports only include authorized branch data.

---

## 3.12 Dashboard & Reports

**Priority:** P1 - High

Included Features:

- Business dashboard.
- Sales overview.
- Purchase overview.
- Product count.
- Customer count.
- Supplier count.
- Current stock overview.
- Expense overview.
- Daily and monthly sales reports.
- Basic inventory reports.
- Basic financial reports.

### Acceptance Criteria

- Dashboard information reflects actual transaction data.
- Users only see authorized information.
- Report filters return correct results.
- Branch-specific reports respect branch restrictions.
- Report calculations are consistent with source records.

---

## 3.13 Subscription Management

**Priority:** P1 - High

Included Features:

- 14-day free trial.
- Subscription plan display.
- Monthly subscription option.
- Yearly subscription option.
- Current subscription information.
- Trial expiry information.
- Subscription status.
- Payment history.
- Manual payment verification and activation.

### Acceptance Criteria

- Free trial duration is correctly maintained.
- Subscription status is displayed accurately.
- Paid subscription activation requires successful payment verification.
- Expired subscriptions follow configured restrictions.
- Subscription history is retained.

---

## 3.14 Platform Super Admin

**Priority:** P1 - High

Included Features:

- Platform administrator login.
- Platform dashboard.
- Company listing.
- Company details.
- Company activation and suspension.
- Subscription plan management.
- Platform activity monitoring.

### Acceptance Criteria

- Only authorized platform administrators can access platform administration.
- Company management actions are recorded.
- Platform permissions remain separate from company permissions.
- Platform administrators can view platform-level subscription information.

---

# 4. Features Excluded from Initial MVP

The following features are planned for future releases.

| Feature | Planned Release |
|---|---|
| Native Android Application | Future |
| Native iOS Application | Future |
| Advanced Business Intelligence | Future |
| AI-Based Sales Forecasting | Future |
| Automated Payroll | Future |
| Advanced Accounting & General Ledger | Future |
| Automated Subscription Billing | Future |
| Advanced Payment Gateway Integrations | Future |
| Multi-Currency Financial Operations | Future |
| Advanced Loyalty & Reward Programs | Future |
| Advanced CRM Automation | Future |
| Third-Party Marketplace Integrations | Future |

These features may be reconsidered based on business priorities and customer requirements.

---

# 5. Global Acceptance Criteria

The MVP will only be accepted when all the following conditions are satisfied:

### Security

- Authentication works correctly.
- Passwords are securely stored.
- Role-based permissions are enforced.
- Tenant isolation tests pass.
- Sensitive configuration is not exposed.

### Functional Correctness

- Core product operations work.
- Sales and checkout work.
- Purchase receiving updates inventory.
- Stock movement history is maintained.
- Customer and supplier balances are consistent.
- Financial calculations are accurate.

### Usability

- Main pages are responsive.
- Navigation is consistent.
- Forms provide validation feedback.
- POS operations are convenient.

### Reliability

- Critical transactions use appropriate database transaction handling.
- Duplicate submissions are prevented where required.
- Errors are handled safely.
- Important actions are logged.

### Testing

- Critical business logic has automated tests.
- Authentication and permission tests pass.
- Tenant isolation tests pass.
- Sales and inventory tests pass.
- Purchase and financial tests pass.

### Documentation

- Project documentation is updated.
- API documentation is available for implemented APIs.
- Deployment instructions are available.

---

# 6. MVP Release Checklist

Before the first MVP release:

- [ ] Authentication and registration completed.
- [ ] Multi-tenant isolation implemented and tested.
- [ ] User roles and permissions implemented.
- [ ] Product management completed.
- [ ] Inventory management completed.
- [ ] Purchase management completed.
- [ ] POS and sales completed.
- [ ] Invoice generation completed.
- [ ] Customer management completed.
- [ ] Supplier management completed.
- [ ] Basic accounting and expenses completed.
- [ ] Branch management completed.
- [ ] Dashboard and essential reports completed.
- [ ] Subscription management completed.
- [ ] Platform administration completed.
- [ ] Automated tests passed.
- [ ] Security checks completed.
- [ ] Database backup strategy configured.
- [ ] Production deployment tested.
- [ ] User documentation prepared.

---

# 7. MVP Success Criteria

The first release will be considered successful when:

1. A business can register and complete onboarding.
2. Company data remains isolated from other companies.
3. Authorized employees can perform assigned tasks.
4. Products and inventory can be managed accurately.
5. Purchases can be recorded and received.
6. Sales can be completed through POS.
7. Invoices can be generated.
8. Customer and supplier balances can be tracked.
9. Essential business reports display accurate information.
10. The platform operates reliably in a production environment.

---

# 8. Future Release Strategy

After the MVP release, future versions may introduce:

- Advanced accounting.
- Improved financial reporting.
- Automated subscription billing.
- Advanced inventory forecasting.
- Mobile applications.
- Business intelligence.
- Industry-specific modules.
- Third-party integrations.

Future releases must maintain compatibility with existing business data and tenant isolation requirements.

---

# 9. Document Status

| Item | Details |
|---|---|
| Document | MVP Scope & Acceptance Criteria |
| Project | LenDen ERP |
| Version | 1.0 |
| Status | Initial Draft |
| Owner | LenDen ERP Project Team |
| Last Updated | 28 December 2026 |

---

**End of Document**
