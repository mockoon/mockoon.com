---
title: Initial setup
meta:
  title: Setup and licensing in Mockoon Pro
  description: Complete the initial setup wizard, activate your offline cryptographic license key, and manage quotas in Mockoon Pro.
order: 202
---

# Initial setup

---

When launching Mockoon Pro for the first time, an interactive **Setup Wizard** guides you through creating the initial administrator account and activating your license.

## Setup wizard

On its first start, Mockoon Pro automatically redirects browser traffic to `/setup`.

![Mockoon Pro Setup Wizard{636x1259}](pro-docs-img:self-hosted-setup-wizard-page.png)

### Configuration fields

- **System info preview**: Displays the active base domain (`MOCKOON_DOMAIN`), storage directory, and runtime mode.
- **License key**: Your signed license key ([request a free 14-day trial](/pro/checkout/?mode=trial), [purchase a license](/pro/checkout/?mode=subscription), or see [Licensing](pro-docs:administration/dashboard-settings#licensing) to learn more).
- **Administrator account (Owner)**: Admin email, optional display name, and password (minimum 8 characters) for local dashboard access. You will be able to [set up OpenID Connect (OIDC) Single Sign-On](pro-docs:administration/authentication) later if needed.
- **Deployed mock instances routing mode**: Choose between subdomain routing (i.e. `https://{subdomain}.domain`) or path-based routing (i.e. `https://domain/mocks/{subdomain}`) for serving deployed mock instances (learn more in the [documentation](pro-docs:self-hosting/installation)).
- **Security & organization**:
  - **JWT secret**: auto-generated secret for signing JSON Web Tokens (JWTs). You can also provide your own secret if needed.
  - **Allowed email domains** (optional): restrict email addresses to specific domains. This can be changed later in the [settings](pro-docs:administration/authentication#email-domain-restrictions).
  - **Organization/Team ID**: your organization/team/deployment identifier (defaults to `team-mockoon-pro`). This is mostly used for logging purposes. You will be able to [organize your users into multiple workspaces](pro-docs:features/workspaces) after the setup.

### Completing the setup

The setup process initializes your configuration, creates the administrator account, and activates your license key.

Upon completion, you are logged in as the team **Owner** and redirected to the **Dashboard**.
