---
title: Audit trail
meta:
  title: Mockoon Pro audit trail documentation
  description: Track and review user sign-ins, 2FA changes, automation API tokens, workspace updates, and mock deployments in the Mockoon Pro audit trail.
order: 903
---

# Audit trail

---

The **audit trail** records administrative, security, and workspace actions performed by users within your team. It provides visibility and accountability across team operations.

## Events logged

The following events are logged in the audit trail:

- **Authentication & users**:
  - User sign-ins (local email/password, OIDC SSO, and client application authentication)
  - Local [two-factor authentication (2FA)](pro-docs:administration/authentication#two-factor-authentication-2fa) enabled or disabled by a user, or reset for another member by an Owner
  - Members invited, added, or removed
  - Members disabled or re-enabled
  - Members role changes
- **Automation API tokens**:
  - [Automation account](pro-docs:administration/authentication#automation-accounts) API tokens created, replaced, or revoked (including when an automation account is deleted). Only the account name (`tokenName`) is recorded—raw token values are never logged.
- **Workspaces**:
  - Workspaces created or renamed
  - Team members assigned or removed from workspaces
- **Settings**:
  - Administration settings updated (including changed setting names and values, without exposing secrets)
- **Mock deployments & environments**:
  - Mock instances started, restarted, or stopped
  - Mock environments created, migrated during server upgrades, or deleted

## Access & viewing

The audit trail is accessible to the **Owner** role from the **Audit** section in the administration portal.

The interface displays a paginated log of events with the timestamp, event type (`Event`), actor (`Performed by`), and action description (`Details`), along with an expandable **Payload** view when structured metadata is recorded.

![Audit trail interface{1193x375}](pro-docs-img:audit-trail-interface.png)

## Retention

Audit events are stored locally in the persistent database on your storage volume (`/data`). By default, events are retained for **1 year** and expired entries are automatically purged daily. Owners can change the retention period in [**Settings**](pro-docs:administration/dashboard-settings#settings).
