---
title: Authentication and user management
meta:
  title: 'Authentication and user management in Mockoon Pro'
  description: 'Configure Local Database authentication, OpenID Connect (OIDC) Single Sign-On, mixed authentication, email domain restrictions, and manage team members.'
order: 901
---

# Authentication and user management

---

Mockoon Pro supports three authentication modes:

- **Local database**: Users authenticate with an email address and password stored by Mockoon Pro.
- **OpenID Connect (OIDC) Single Sign-On**: All users authenticate through your Identity Provider.
- **Mixed**: Local database authentication and OIDC Single Sign-On are available at the same time.

Public registration is closed; new users join through single-use invitation links or enterprise SSO.

![Authentication Modes{946x193}](pro-docs-img:pro-authentication-modes-mixed.png)

## Local database (Default)

In local authentication mode, user accounts and credentials are saved in your local database. Users sign in with their email and password, and the team owner can invite members from the **Users** page.

This mode can operate completely offline by sharing single-use invitation links manually. To send **email invitations** automatically or use **password reset** emails, an [SMTP server must be configured](pro-docs:administration/dashboard-settings#email-smtp) in **Settings**.

### User management

The **Users** page allows the team Owner to oversee team access:

- Invite one or multiple users at once (using comma-separated email addresses).
- Review pending invitations, view their creation dates, and revoke unneeded links.
- Monitor active members and pending invitations against your allocated seat count.
- Temporarily disable user accounts to immediately revoke active sessions and tokens without deleting data.
- Reset two-factor authentication (2FA) for another member if they lose access to their authenticator app.
- Change the role of a member (for example promote a `User` to `Owner`) using the role selector. You cannot change your own role, and the last remaining Owner can never be demoted. The roles of disabled users cannot be changed.
- Permanently remove users from the team and database.

![User Management in Settings{1023x844}](pro-docs-img:pro-settings-users.png)

#### Member invitations

For local accounts, invitations are the primary method for adding new team members.

> 💡 Invitations are only applicable for local accounts and do not apply to users logging in via OIDC SSO.

#### Inviting team members

1. Go to **Users**.
2. In **Invite new user**, enter one or multiple comma-separated email addresses (up to 20 at once) and select the role (`User` or `Owner`).
3. Click **Send Invite** (when [SMTP](pro-docs:administration/dashboard-settings#email-smtp) is configured) or **Generate Invite Link**.
4. If SMTP is configured, each invited user automatically receives an email with their single-use invitation link. In all cases, the generated invitation link(s) (`https://mockoon.company.com/invite?token=...`) are also displayed on the page so you can copy and share them directly.

> 💡 Invitation links are valid for **7 days** and expire automatically if unclaimed.

#### Claiming an invitation

1. The user opens the link in their browser.
2. The user enters and confirms their password.
3. Upon submission, the account is created, added to the team, and logged in.

#### Updating or resetting passwords

- **Self-service password update**: Signed-in local users can update their display name and change their password at any time from their **Profile** page. Changing a password immediately revokes any existing desktop/web refresh tokens for that account.
- **Password reset**: Email-based password resets require [SMTP to be configured](pro-docs:administration/dashboard-settings#email-smtp) in **Settings**.

### Two-factor authentication (2FA)

When [local 2FA is enabled on the instance](pro-docs:self-hosting/installation#local-two-factor-authentication), local users can enroll or disable an authenticator app (TOTP) from their **Profile** page.

On the **Users** page, **Owners** can check 2FA status and use **Reset 2FA** to clear another user's second factor if they lose access to their authenticator app.

## OpenID Connect (OIDC) Single Sign-On

OIDC Single Sign-On delegates authentication to your Identity Provider (IdP) for centralized user lifecycle management, MFA, and access control.

Supported identity providers include **Microsoft Entra ID**, **Okta**, **Keycloak**, **Google Workspace**, **Auth0**, **Ping Identity**, and any provider supporting OpenID Connect Discovery (`.well-known/openid-configuration`).

### Configuring OIDC SSO

1. In your Identity Provider, register a Web Application client.
2. Add your Mockoon instance redirect URI as an authorized Callback URI (replace `mockoon.company.com` with your own domain):
   ```text
   https://mockoon.company.com/auth/oidc/callback
   ```
3. In Mockoon Pro, go to **Settings**.
4. Select **Single Sign-On (OpenID Connect / OIDC)**.
5. Fill in the details:
   - **OIDC Issuer URL**: Provider discovery endpoint (e.g. `https://login.microsoftonline.com/<tenant-id>/v2.0` or `https://auth.company.com/realms/mockoon`).
   - **Client ID**: Application client ID.
   - **Client Secret**: Application client secret.
6. Click **Save Changes**.

![OIDC Single Sign-On Configuration in Settings{949x583}](pro-docs-img:pro-settings-oidc-mixed.png)

Settings are verified and applied immediately without restarting the server.

### Restricting who can sign in with SSO

OIDC users do not need an invitation. Mockoon Pro creates their account on the first successful SSO sign-in, subject to seat availability. New users join an existing team as regular users. [Workspace access](pro-docs:features/workspaces) is managed separately in Mockoon Pro.

To limit sign-in to specific people, enforce access to the Mockoon Pro application in your identity provider. [Allowed Email Domains](#email-domain-restrictions) is an additional filter, not a substitute for user or group assignment.

- **Microsoft Entra ID:** Open the Mockoon Pro **Enterprise application**, set **Assignment required?** to **Yes** under **Properties**, and assign only the intended users or groups under **Users and groups**. See [Microsoft's assignment guide](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/assign-user-or-group-access-portal).
- **Keycloak:** Create a client role such as `mockoon-pro.access` (client ID `mockoon-pro`, role name `access`) and assign it to the intended users or group. Use a custom browser authentication flow that checks the role after the user's identity is established: add a conditional sub-flow with **Condition - User Role**, enable **Negate output**, and set **Deny Access** to **Required**. Select the flow under the Mockoon Pro client's **Advanced → Authentication flow overrides → Browser Flow**. Follow the [Keycloak conditional flow guide](https://www.keycloak.org/docs/latest/server_admin/#_conditions-in-conditional-flows), and ensure the check applies to every sign-in path you enable, including existing SSO sessions and brokered sign-ins. Adding the role to a token alone does not restrict sign-in.

Test with one allowed and one unassigned user before rolling out. To revoke existing Mockoon Pro sessions and tokens, also disable the user on the **Users** page in Mockoon Pro after removing their IdP access.

## Mixed authentication

Mixed mode enables **Local database** and **OIDC Single Sign-On** together. It is useful when progressively adopting SSO or when selected users and administrators still require local password access.

Authentication is determined per account. Local accounts continue to use their email address and password, while OIDC accounts authenticate through the configured Identity Provider.

### Account linking

When an existing local user (such as the initial administrator) signs in through OIDC with a verified email matching their local account, Mockoon automatically links the accounts while preserving the user's team role, workspace access, and environments.

After an account is linked, **OIDC supersedes local password authentication for that account**. The stored password is removed, existing sessions are revoked, and the user must subsequently sign in through the Identity Provider. Other unlinked local accounts can continue using password authentication while mixed mode is enabled.

## Email domain restrictions

Restrict invitations and logins to approved corporate email domains:

1. Go to **Settings**.
2. Enter comma-separated domains in **Allowed Email Domains** (e.g. `company.com, engineering.company.com`).
3. Click **Save Changes**.

When set:

- Invitations can only be generated for matching email domains.
- Local logins and OIDC logins from unapproved domains are rejected.

Leave empty to allow all email domains.

![Allowed Email Domains in Settings{936x160}](pro-docs-img:pro-settings-allowed-email-domains.png)

## Automation accounts

Automation accounts give scripts and CI/CD jobs access to the [Automation API](pro-docs:features/automation-api) without using a person's login. They cannot sign in to the dashboard. Each account uses one user seat until it is deleted, even if its token expires or is revoked. An account can have only one active token at a time.

Only Owners can create and manage automation accounts:

1. Open **Users → Automation** in the Pro dashboard and expand **Create automation account**.
2. Enter a **Name** (up to 80 characters, for example `CI`) and choose a **Token duration**: 7, 30, 90, or 365 days, or **Never expires**.
3. Select one or more [workspaces](pro-docs:features/workspaces) and the [access rights](pro-docs:features/automation-api#scopes-access-rights) the account needs. Grant only the workspaces and rights required for the job.
4. Click **Create account** and copy the token. It is displayed only once. Store it in a CI secret manager or vault.

To rotate a token, choose **Replace**. The old token stops working immediately, so update any scripts or CI jobs that use it. Choose **Revoke** to invalidate a token without deleting the account, then **Generate** when you need a new one. Choose **Delete** to invalidate any active token and free the seat. Token creation and revocation events are recorded in the [audit trail](pro-docs:administration/audit-trail).
