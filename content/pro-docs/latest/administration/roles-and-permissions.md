---
title: Roles and permissions
meta:
  title: Mockoon Pro roles and permissions
  description: Understand user roles, Owner permissions, workspace access control, and automation accounts in Mockoon Pro.
order: 902
---

# Roles and permissions

---

Mockoon Pro uses a **roles and permissions** system to govern access to administrative settings, team management, and workspace resources.

## Team roles

Mockoon Pro defines two interactive user roles:

- **Owner**: Full access to all resources and [workspaces](pro-docs:features/workspaces), administrative settings, license allocation, user management, [automation accounts](pro-docs:administration/authentication#automation-accounts), and mock instances.
- **User**: Access to create, edit, synchronize, and deploy mock environments in their assigned workspaces. Users may belong to multiple workspaces or none.

Owner and User accounts, pending invitations, and [automation accounts](pro-docs:administration/authentication#automation-accounts) each count toward your total allocated user seats.

## Automation accounts

In addition to interactive user roles, **Owners** can create non-interactive [automation accounts](pro-docs:administration/authentication#automation-accounts) from **Users → Automation** for scripts and CI/CD pipelines:

- **API-only access**: Automation accounts authenticate exclusively to the read-only [Automation API](pro-docs:features/automation-api) (`/api/v1`) with a single active bearer token (`mkn_pro_sk_...`). They cannot sign in to the administration dashboard, Mockoon Desktop, or the embedded web application.
- **Workspace & permission scoping**: Each automation account is restricted to the specific [workspaces](pro-docs:features/workspaces) and access rights (`Read environments` / `environments:read`) granted when the account is created.
- **Seat usage**: Each automation account consumes **one user seat** until the account is deleted, even if its token is expired or revoked.

## Permissions

|                                                                                                                  | Owner                                                                          | User                                                                           |
| ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| **Workspace & resources**                                                                                        |                                                                                |                                                                                |
| [Access embedded web app](pro-docs:clients/embedded-web-application)                                             | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> |
| [Connect Mockoon Desktop](pro-docs:clients/desktop-application)                                                  | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> |
| [Real-time data synchronization](pro-docs:features/data-synchronization-team-collaboration)                      | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> |
| [Deploy & manage mock instances](pro-docs:features/api-mock-deployments)                                         | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> |
| Access all workspaces                                                                                            | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| **Team management**                                                                                              |                                                                                |                                                                                |
| [Create and manage workspaces](pro-docs:features/workspaces#create-and-manage-workspaces)                        | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| Assign workspace memberships                                                                                     | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| [Invite new members](pro-docs:administration/authentication#member-invitations)                                  | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| Revoke pending invitations                                                                                       | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| [Create and manage automation accounts](pro-docs:administration/authentication#automation-accounts)              | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| [Reset members' two-factor authentication](pro-docs:administration/authentication#two-factor-authentication-2fa) | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| Disable / enable team members                                                                                    | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| Change team members' roles                                                                                       | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| Delete team members                                                                                              | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| **System administration**                                                                                        |                                                                                |                                                                                |
| [Manage system settings](pro-docs:administration/dashboard-settings#settings)                                    | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| [Configure authentication & SSO](pro-docs:administration/authentication)                                         | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| [Update license key & allocation](pro-docs:administration/dashboard-settings#licensing)                          | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| Restrict allowed email domains                                                                                   | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| [View audit trail](pro-docs:administration/audit-trail)                                                          | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-danger fw-bold fs-3 me-2"><i class="icon-clear"></i></span>  |
| View running instances on dashboard                                                                              | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> | <span class="text-success fw-bold fs-3 me-2"><i class="icon-check"></i></span> |
