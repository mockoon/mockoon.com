---
title: Audit trail
meta:
  title: Mockoon Pro audit trail documentation
  description: Track and review administrative and workspace actions with the Mockoon Pro audit trail.
order: 903
---

# Audit trail

---

The **audit trail** records administrative, security, and workspace actions performed by users within your team. It provides visibility and accountability across team operations.

## Events logged

The following events are logged in the audit trail:

- **Authentication & users**:
  - User sign-ins (local email/password, OIDC SSO, and client application authentication)
  - Members invited, added, or removed
  - Members disabled or re-enabled
  - Members role changes
- **Workspaces**:
  - Workspaces created or renamed
  - Team members assigned or removed from workspaces
- **Settings**:
  - Administration settings updated
- **Mock deployments & environments**:
  - Mock instances started, restarted, or stopped
  - Mock environments created or deleted

## Access & viewing

The audit trail is accessible to the **Owner** role from the **Audit** section in the administration portal.

The interface displays a paginated log of events with the action description, actor (user email or system), event timestamp, and associated metadata.

![Audit trail interface{1193x375}](pro-docs-img:audit-trail-interface.png)

## Retention

Audit events are stored locally in the persistent database on your storage volume (`/data`). By default, events are retained for **1 year** and expired entries are automatically purged daily. Owners can change the retention period in [**Settings**](pro-docs:administration/dashboard-settings#audit-trail-retention).
