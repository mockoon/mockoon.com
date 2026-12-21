---
title: Dashboard and settings
meta:
  title: Dashboard and settings in Mockoon Pro
  description: Manage system settings, monitor running mock instances, configure database backups, and secure your Mockoon Pro deployment.
order: 900
---

# Dashboard and settings

---

Mockoon Pro includes an administration portal to manage team members, workspaces, system settings, mock server deployments, and monitoring.

## Dashboard

The **Dashboard** provides an operational overview of your instance. It displays key metrics (total synchronized environments, active mock instances, registered members, and currently connected users), a live list of deployed mock APIs with direct links to their subdomain URLs, and a single-click button to open the embedded web app.

![Mockoon Pro Dashboard{1467x383}](pro-docs-img:pro-dashboard.png)

From the Dashboard, owners can quickly navigate to different sections of the administration portal, including [user management](pro-docs:administration/authentication), [workspaces](pro-docs:features/workspaces), [settings](pro-docs:administration/dashboard-settings#settings).

## Settings

The **Settings** page is accessible to the **Owner** role and allows them to configure system-wide settings:

- **License & allocation**: Review your plan, total license pool, adjust user and mock allocations, and update your license key.
- **Allowed email domains**: Restrict member invitations and logins to approved corporate domains.
- **Authentication mode**: Switch between local database accounts, OpenID Connect (OIDC) SSO, or mixed mode (see [authentication documentation](pro-docs:administration/authentication) for more details).
- **Mock instances routing**: Choose between subdomain routing (`https://{subdomain}.mockoon.company.com`) and path-based routing (`https://mockoon.company.com/mocks/{subdomain}`).
- **Email (SMTP)**: Configure an optional SMTP server to automatically send invitation emails and password reset emails for local accounts (see [Email (SMTP)](#email-smtp) below).
- **Logs & audit retention**: Configure the [audit trail](pro-docs:administration/audit-trail) retention period (`1`, `2`, `3`, `5`, `10` years, or `Unlimited`) and toggle forwarding of mock runner output to the server logs.

### Licensing

Mockoon Pro licenses operate **100% offline**. The server validates your license key cryptographically and never contacts external servers.

You can [request a free 14-day trial](/pro/checkout/?mode=trial) or [purchase a license](/pro/checkout/?mode=subscription) on our website.

Mockoon Pro can also be purchased through [**AWS Marketplace**](https://aws.amazon.com/marketplace/pp/prodview-vspshwxf7b66c), with subscription charges billed through your AWS account. [Contact us](/contact-form/) to discuss a private offer. Pricing, quantities, currency, and purchase terms are specified in the AWS offer.

Your license provides a total pool of **licenses** that you can allocate between users (seats) and saved remote mocks.

Your license key determines:

- **Plan tier**: Team or Enterprise.
- **Total licenses count**: Total capacity available for allocation.
- **Expiration date**: The license validity period.

#### Purchasing through AWS Marketplace

1. Purchase your license slots from the [Mockoon Pro listing in AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-vspshwxf7b66c).
2. Select **Set up your account** from your AWS Marketplace purchase or subscription details. This opens the Mockoon activation page; it does not require creating a Mockoon account.
3. Enter the email address where you want to receive your license. After verifying the purchase, Mockoon emails your license key and setup details.
4. Enter the key during initial setup, or update it in **Settings** (`/settings`) on an existing deployment.

Each slot covers one user or one saved remote mock, with the same allocation model described below. Manage renewals, quantity changes, and cancellation through AWS Marketplace. When a renewal or quantity change produces an updated key, it is sent to your delivery email and must be applied to your deployment.

#### Allocating licenses

In **Settings**, you can adjust how your total licenses are distributed between:

- **Users (seats)**: Number of team members (active users, pending invitations, and [automation accounts](pro-docs:administration/authentication#automation-accounts)).
- **Mocks**: Number of saved remote environments, each of which can also have a deployed instance. Stopping an instance does not free its mock's license; the mock must be deleted before reducing this allocation.

For example, with a 30-license key, you can allocate 10 seats for your team and 20 mocks, which can each be deployed. You can adjust this ratio while keeping enough licenses for existing users, invitations, and mocks.

#### License renewal & updates

When renewing or upgrading your license:

1. Obtain your new license key from your Mockoon customer portal or sales representative.
2. Log in as the **Owner** and go to **Settings**.
3. Paste the new key into **Update License Key**.
4. Click **Save Changes**.

The license is applied immediately without restarting the server or interrupting active mock APIs.

### Email (SMTP)

Configuring an SMTP server is optional. When SMTP is not configured, Owners can still invite local users by copying and sharing generated invitation links manually.

When SMTP is configured, Mockoon Pro uses it to send transactional emails for local accounts, such as **user invitation emails** and **password reset emails**.

To configure SMTP in **Settings**:

1. Enter your **SMTP Host** and **SMTP Port** (defaults to `587`; port `465` uses implicit TLS, while other ports upgrade via `STARTTLS` when supported).
2. **(Optional)** Enter **SMTP User** and **SMTP Password** if your SMTP server requires authentication. Leave the user empty for unauthenticated internal SMTP relays.
3. Customize the **Sender Name** (defaults to `no-reply`) and **Sender Email** (defaults to `no-reply@<your-domain>`).
4. Click **Save Changes**.
5. Click **Send Test Email** to send a test message to your administrator email address and verify your configuration.
