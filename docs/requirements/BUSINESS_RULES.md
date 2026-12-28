
# LenDen — Business Rules

**Project Name:** LenDen  
**Product Type:** Enterprise Inventory & POS Management System  
**Tagline:** Smarter Business. Simpler Management.  
**Document Version:** 2.0  
**Status:** Draft — Pending Final Requirements Approval  
**Last Updated:** 28 December 2026

---

## 1. Introduction

This document defines the business rules that govern the LenDen ERP platform.

These rules ensure consistent business operations, secure tenant data isolation, accurate inventory management, reliable financial records, and controlled access across the platform.

All modules and business workflows must follow these rules.

---

## 2. Platform & Multi-Tenant Rules

**BR-001:** LenDen must operate as a Multi-Tenant SaaS platform.

**BR-002:** Multiple independent companies may use the same platform.

**BR-003:** The system must use a Shared Database + Shared Schema architecture.

**BR-004:** Tenant-specific records must be associated with the relevant `company_id`.

**BR-005:** A user must only access data belonging to their authorized company.

**BR-006:** Tenant isolation must be enforced at the backend, API, and database query levels where applicable.

**BR-007:** Users must not access another company's data by manipulating URLs, IDs, API requests, or query parameters.

**BR-008:** Platform-level data must remain separate from tenant-specific business data.

**BR-009:** Platform Super Admin may manage platform-level operations but must not automatically receive unrestricted access to private business data.

**BR-010:** Every company must have its own independent business configuration, branches, employees, products, customers, suppliers, inventory, and financial records.

**BR-011:** Deleting or suspending one company must not affect another company's data.

**BR-012:** PostgreSQL Row-Level Security (RLS) may be implemented as an additional tenant isolation layer.

---

## 3. Registration & Authentication Rules

**BR-013:** A business owner must register an account before creating a company.

**BR-014:** Email verification must be completed before account activation.

**BR-015:** A company must complete its required onboarding information before normal business operations begin.

**BR-016:** The first registered business owner becomes the initial owner and administrator of that company.

**BR-017:** Each company must have at least one active owner or authorized administrator.

**BR-018:** Users must authenticate before accessing protected system features.

**BR-019:** Passwords must be securely hashed and never stored as plain text.

**BR-020:** Users must be able to reset forgotten passwords through a secure verification process.

**BR-021:** Login attempts and sensitive authentication activities should be logged.

**BR-022:** Suspended or inactive users must not access protected business operations.

---

## 4. User Roles & Permission Rules

**BR-023:** The platform must support role-based access control (RBAC).

**BR-024:** The system must support the following primary roles:

1. Platform Super Admin
2. Business Owner
3. Business Admin
4. Branch Manager
5. Salesperson / Cashier
6. Inventory Manager
7. Purchase Manager
8. Accountant
9. General Staff

**BR-025:** Each role must have predefined permissions.

**BR-026:** Business Owners may manage their company's users, branches, settings, and subscription.

**BR-027:** Business Admins may manage authorized company operations.

**BR-028:** Branch Managers must be restricted to their assigned branch unless additional permissions are granted.

**BR-029:** Employees must only access modules permitted by their assigned roles and permissions.

**BR-030:** Users must not grant themselves additional permissions.

**BR-031:** Sensitive actions such as financial adjustments, stock adjustments, and record deletion must require appropriate permissions.

**BR-032:** The system should support custom permissions where required.

**BR-033:** Permission changes must be recorded in the audit log.

---

## 5. Company & Branch Rules

**BR-034:** Each company must have a unique company identity within the platform.

**BR-035:** A company may operate one or multiple branches.

**BR-036:** Each branch must belong to exactly one company.

**BR-037:** A branch must not access another company's branch data.

**BR-038:** Each branch must have its own business information and operational configuration.

**BR-039:** A branch may have multiple warehouses.

**BR-040:** Each warehouse must belong to one specific branch and company.

**BR-041:** Employees may be assigned to one or multiple authorized branches according to their permissions.

**BR-042:** Branch-level access restrictions must be enforced in all relevant modules.

**BR-043:** Branches with historical transactions must not be permanently deleted without an appropriate data retention and archival process.

---

## 6. Product Management Rules

**BR-044:** Every product must belong to a specific company.

**BR-045:** Product names and SKU codes must follow company-level uniqueness rules.

**BR-046:** Each product should have a unique SKU within its company.

**BR-047:** Products may belong to categories and brands.

**BR-048:** Products may have purchase prices and selling prices.

**BR-049:** Product prices must not be negative.

**BR-050:** Products may support barcode-based identification.

**BR-051:** Products may have units of measurement.

**BR-052:** The system should support product variations where applicable.

**BR-053:** A product must not be permanently deleted if it is referenced by historical transactions.

**BR-054:** Inactive products must not be available for new sales or purchases unless explicitly permitted.

---

## 7. Inventory & Warehouse Rules

**BR-055:** Inventory must be tracked separately for each product and warehouse.

**BR-056:** A product's stock quantity must not be treated as one universal quantity across all branches and warehouses.

**BR-057:** The system must calculate available stock using warehouse-level inventory records.

**BR-058:** Negative stock is strictly prohibited.

**BR-059:** A sale must not reduce available stock below zero.

**BR-060:** Stock availability must be validated during checkout.

**BR-061:** Stock validation must handle concurrent sales to prevent overselling.

**BR-062:** Stock changes must create corresponding stock movement records.

**BR-063:** Stock movements must record the product, warehouse, quantity, movement type, reference, date, and responsible user where applicable.

**BR-064:** Stock adjustments must require appropriate permissions and a recorded reason.

**BR-065:** Stock transfers must identify both the source and destination warehouses.

**BR-066:** A stock transfer must reduce the source warehouse quantity and increase the destination warehouse quantity consistently.

**BR-067:** Stock transfer operations must be recorded in stock movement history.

**BR-068:** Stock receiving from purchases must update the relevant warehouse inventory.

**BR-069:** Returned sale items may increase inventory only after the return is approved and the item's condition is confirmed suitable for resale.

**BR-070:** Damaged or unsellable returned products must not be added to available sellable stock.

**BR-071:** Historical stock movement records must not be silently modified or deleted.

---

## 8. Purchase Management Rules

**BR-072:** Every purchase must belong to a specific company.

**BR-073:** A purchase must reference a valid supplier where applicable.

**BR-074:** A purchase must contain one or more purchase items.

**BR-075:** Purchase quantities and prices must be greater than zero.

**BR-076:** Purchase records must identify the receiving branch and warehouse.

**BR-077:** The system must support partial purchase receiving.

**BR-078:** Only the quantity actually received and accepted may be added to inventory.

**BR-079:** The system must track ordered, received, and remaining quantities separately.

**BR-080:** A purchase must not be marked fully received until all required quantities have been received or otherwise resolved.

**BR-081:** Purchase payments may be partial or complete.

**BR-082:** Outstanding purchase amounts must be reflected in supplier balances.

**BR-083:** Purchase cancellations and adjustments must follow authorized approval rules.

---

## 9. POS & Sales Rules

**BR-084:** Every sale must belong to a specific company and branch.

**BR-085:** A sale must contain at least one valid product item.

**BR-086:** Product quantities must be greater than zero.

**BR-087:** The system must validate product availability before confirming a sale.

**BR-088:** A sale must not be completed if it causes negative stock.

**BR-089:** The system must prevent duplicate checkout processing.

**BR-090:** Each sale must have a unique transaction or invoice number within its company.

**BR-091:** The system must calculate subtotal, discount, tax where applicable, and final payable amount accurately.

**BR-092:** Discounts must follow the user's assigned permissions and company settings.

**BR-093:** A sale must record the responsible cashier or employee.

**BR-094:** Completed sales must create corresponding inventory movements.

**BR-095:** Completed sales must retain their historical transaction details.

**BR-096:** Sales returns must reference the original sale whenever applicable.

**BR-097:** Returned quantities must not exceed the eligible quantity from the original sale, considering previous returns.

**BR-098:** Sales returns must record the returned items, quantities, reason, and responsible user.

**BR-099:** Refunds and financial adjustments must follow authorized permissions.

**BR-100:** Sales cancellation must not silently remove historical transaction records.

---

## 10. Payment Rules

**BR-101:** The MVP must support the following payment methods:

1. Cash
2. bKash
3. Nagad
4. Bank

**BR-102:** The MVP must record and track payments without requiring direct payment gateway or API integration.

**BR-103:** Every payment must reference its relevant sale, purchase, expense, or financial transaction.

**BR-104:** The system must support full and partial payments.

**BR-105:** A transaction may contain multiple payment entries.

**BR-106:** Each payment entry must record the amount, payment method, date, and responsible user where applicable.

**BR-107:** Payment amounts must not be negative.

**BR-108:** The total recorded payment must not exceed the authorized payable amount unless the transaction explicitly supports advance or overpayment handling.

**BR-109:** Outstanding amounts must be calculated accurately.

**BR-110:** Customer due balances must be updated after relevant sales, payments, and approved returns.

**BR-111:** Supplier balances must be updated after purchases, payments, and approved adjustments.

**BR-112:** Payment records must retain their transaction history.

**BR-113:** Payment corrections must be performed through authorized adjustment or reversal procedures rather than silently overwriting historical records.

---

## 11. Customer Management Rules

**BR-114:** Every customer must belong to a specific company.

**BR-115:** Customer information must remain isolated between companies.

**BR-116:** The system should support customer contact information and transaction history.

**BR-117:** Customer balances must reflect sales, payments, returns, and adjustments.

**BR-118:** Customer due amounts must be calculated from relevant outstanding transactions.

**BR-119:** Customer payments must be recorded with payment method and transaction reference.

**BR-120:** Customer records with historical transactions must not be permanently deleted without an appropriate archival process.

---

## 12. Supplier Management Rules

**BR-121:** Every supplier must belong to a specific company.

**BR-122:** Supplier information must remain isolated between companies.

**BR-123:** The system should maintain supplier contact and purchase history.

**BR-124:** Supplier balances must reflect purchases, payments, and approved adjustments.

**BR-125:** Supplier payments must reference the relevant supplier and financial transaction.

**BR-126:** Supplier records with historical transactions must not be permanently deleted without an appropriate archival process.

---

## 13. Basic Accounting & Expense Rules

**BR-127:** The MVP accounting module must support basic income, expense, due, and cash summaries.

**BR-128:** Full double-entry accounting and advanced general ledger functionality are outside the MVP scope.

**BR-129:** Income records must be linked to relevant business transactions where applicable.

**BR-130:** Expense records must belong to a specific company and branch where applicable.

**BR-131:** Every expense must include an amount, category, date, and responsible user.

**BR-132:** Expense amounts must be greater than zero.

**BR-133:** Expense records must support descriptions and optional attachments where applicable.

**BR-134:** Cash summaries must be calculated from recorded cash transactions and relevant adjustments.

**BR-135:** Cash, bKash, Nagad, and Bank transactions must remain distinguishable in financial summaries.

**BR-136:** Customer dues and supplier outstanding balances must be included in relevant financial reports.

**BR-137:** Financial records must not be silently deleted or modified.

**BR-138:** Financial corrections must follow authorized adjustment procedures.

---

## 14. Employee Management Rules

**BR-139:** Every employee must belong to a specific company.

**BR-140:** Employees must be assigned appropriate roles and permissions.

**BR-141:** Employees may be assigned to authorized branches.

**BR-142:** Employee access must be restricted according to assigned roles and branch permissions.

**BR-143:** Deactivated employees must not access protected business operations.

**BR-144:** Employee activity must be logged for important business operations.

**BR-145:** Employee records with historical transactions must retain the relevant transaction references.

---

## 15. Subscription & Trial Rules

**BR-146:** LenDen must support a 14-day free trial for eligible new companies.

**BR-147:** The free trial must begin after successful completion of company onboarding.

**BR-148:** Each company must have an identifiable subscription status.

**BR-149:** The platform must support monthly and yearly subscription plans.

**BR-150:** Subscription plans may define feature access, usage limits, and other plan restrictions.

**BR-151:** The Business Owner must be able to view subscription information and billing history.

**BR-152:** The system must notify the company about upcoming trial or subscription expiry where applicable.

**BR-153:** After trial expiry, normal business write operations must be blocked.

**BR-154:** After trial expiry, the company must retain read-only access to its historical business data.

**BR-155:** The Business Owner must retain access to billing and subscription management features after trial expiry.

**BR-156:** Historical company data must not be automatically deleted because of trial or subscription expiry.

**BR-157:** Verified subscription payment must restore the company's normal permitted access.

**BR-158:** Suspended subscriptions must not permit unauthorized business write operations.

**BR-159:** Platform Super Admin must be able to manage subscription plans and company subscription status.

---

## 16. Reports & Analytics Rules

**BR-160:** Reports must only contain data the requesting user is authorized to access.

**BR-161:** Company-level reports must not include another company's data.

**BR-162:** Branch-level reports must respect branch access restrictions.

**BR-163:** Sales reports must use recorded sales transactions.

**BR-164:** Inventory reports must use warehouse-level stock records.

**BR-165:** Purchase reports must reflect actual ordered and received quantities.

**BR-166:** Financial reports must use recorded payments, expenses, dues, and approved adjustments.

**BR-167:** Report filters should support relevant date ranges, branches, products, and transaction types.

**BR-168:** Exported reports must follow the same permission and tenant isolation rules as on-screen reports.

---

## 17. Audit Log & Security Rules

**BR-169:** Important business operations must generate audit log entries.

**BR-170:** Audit logs should record the responsible user, action, affected record, timestamp, and relevant context.

**BR-171:** Sensitive operations such as financial adjustments, stock adjustments, permission changes, and subscription changes must be auditable.

**BR-172:** Users must not modify or delete audit logs through normal business interfaces.

**BR-173:** API endpoints must enforce authentication and authorization.

**BR-174:** Tenant isolation must be enforced for all tenant-specific API operations.

**BR-175:** Sensitive information must not be exposed in application logs or error responses.

**BR-176:** Business data must be protected against unauthorized access, modification, and deletion.

---

## 18. Data Integrity & Transaction Rules

**BR-177:** Important financial and inventory operations must use database transactions where appropriate.

**BR-178:** A completed sale and its corresponding stock and payment records must remain consistent.

**BR-179:** Purchase receiving and its corresponding stock updates must remain consistent.

**BR-180:** Stock transfers must update both source and destination warehouse records consistently.

**BR-181:** Concurrent transactions must not produce invalid stock balances.

**BR-182:** Duplicate form submissions and repeated API requests must not create duplicate financial or inventory transactions.

**BR-183:** Transaction references must remain traceable throughout the system.

**BR-184:** Historical business records must be retained according to the platform's data retention policy.

---

## 19. General System Rules

**BR-185:** All business dates and timestamps must follow a consistent timezone policy.

**BR-186:** Currency values must use appropriate decimal precision.

**BR-187:** Important business operations must provide clear success or failure feedback.

**BR-188:** Validation errors must explain what needs to be corrected.

**BR-189:** The system must maintain responsive and usable interfaces across supported devices.

**BR-190:** New modules must follow the established tenant isolation, permission, audit, and data integrity rules.

**BR-191:** Future modules must not weaken existing security or business rules.

---

## 20. Future Business Rules

The following areas may receive additional business rules in future development phases:

- Full double-entry accounting
- Advanced tax and VAT management
- Automated payment gateway integration
- Advanced payroll management
- E-commerce integration
- Multi-currency support
- Advanced manufacturing and production
- Franchise management
- Advanced approval workflows
- Automated recurring billing
- Advanced business intelligence

These features are not automatically included in the MVP.

---

## 21. Document Status

**Document:** Business Rules  
**Version:** 2.0  
**Status:** Draft — Pending Final Requirements Approval  
**Project:** LenDen ERP

This document will be reviewed and finalized before the completion of Phase 01: Project Planning & Requirements.
