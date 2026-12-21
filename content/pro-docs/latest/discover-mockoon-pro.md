---
title: Discover Mockoon Pro
meta:
  title: Discover Mockoon Pro
  description: Deploy Mockoon on your own private infrastructure with data synchronization, team collaboration, mock hosting, and embedded web application.
order: 100
---

# Discover Mockoon Pro

---

> 💡 If you are looking for the multi-tenant cloud version of the documentation, please refer to the legacy [Mockoon Cloud documentation](/cloud/docs/about/).

**Mockoon Pro** brings collaboration directly into your own private infrastructure, sovereign cloud, on-premises servers, or air-gapped network.

It packages everything required to run a full-featured, team-wide mock API platform in a single lightweight service: **real-time data synchronization**, **mock API hosting and orchestration**, an **embedded web application**, an **administration dashboard**, and enterprise **single sign-on (SSO)**.

## Core capabilities

- **[Collaboration](pro-docs:features/data-synchronization-team-collaboration)**: Work together with your team in real time, with presence indicators and conflict resolution.
- **[Mock deployments](pro-docs:features/api-mock-deployments)**: Deploy running mock servers directly on your internal network with subdomain or path-based routing.
- **[Web app](pro-docs:clients/embedded-web-application)**: Access and edit your mock APIs directly in your browser without installing the desktop application.
- **[Workspaces and access control](pro-docs:features/workspaces)**: Organize synchronized mock APIs and control which team members can access and deploy them.
- **[Automation API](pro-docs:features/automation-api)**: List synchronized environments, inspect running deployment URLs, and pull saved definitions into CI/CD pipelines using workspace-scoped tokens.
- **[Authentication and users management](pro-docs:administration/authentication)**: Support for local accounts (with optional TOTP 2FA), member invitations, automation accounts, and OpenID Connect (OIDC) Single Sign-On.
- **[Audit trail](pro-docs:administration/audit-trail)**: Track administrative, security, and workspace events.

## Self-hosting or managed cloud

Mockoon Pro can be deployed either on your **own private infrastructure (self-hosted)** or as a **managed cloud service** provided by Mockoon. The self-hosted option gives you full control over your data and network environment, while the managed cloud option offers convenience and reduced operational overhead.

[Contact us](/contact-form/) for more information about the managed cloud option or visit our [pricing page](/pricing/).

## Architecture

Mockoon Pro runs as a **lightweight Docker container with zero external database dependencies**. All state and mock environment data are stored in the mounted `/data` directory.

```mermaid
flowchart LR
  client["Mockoon client<br/>Desktop or embedded web app"]

  subgraph container[Mockoon Pro Docker container]
    api["API<br/>http://mockoon.company.com"]
    websocket["Real-time synchronization<br/>ws://mockoon.company.com"]
    orchestrator[Mock instances orchestrator]

    subgraph pool[Running mock instance pool]
      instance1["Mock instance A<br/>users.mockoon.company.com"]
      instance2["Mock instance B<br/>payments.mockoon.company.com"]
      instance3["Mock instance ...<br/>{subdomain}.mockoon.company.com"]
    end
  end

  storage[(Mounted /data volume)]
  consumers[Applications and API consumers]

  client -->|API operations| api
  client <-->|Real-time updates| websocket
  api --> orchestrator
  orchestrator --> instance1
  orchestrator --> instance2
  orchestrator --> instance3
  api --> storage
  websocket --> storage
  consumers -->|Mock API requests| pool

  classDef mockoon fill:#335EEA,stroke:#2347BE,stroke-width:2px,color:#FFFFFF
  classDef service fill:#E9EEFF,stroke:#6C8AEC,stroke-width:2px,color:#1E2A5A
  classDef storage fill:#FFF4D6,stroke:#D99A16,stroke-width:2px,color:#5A3B00
  class client,consumers mockoon
  class api,websocket,orchestrator,instance1,instance2,instance3 service
  class storage storage
  style container fill:#F7F8FC,stroke:#9AA8C7,stroke-width:2px,color:#1E2A5A
  style pool fill:#E8F7F3,stroke:#49AE99,stroke-width:2px,color:#123C35
  linkStyle default stroke:#697386,stroke-width:1.5px
```

The desktop or embedded web client connects to the base domain (for example, `mockoon.company.com`) for API operations and real-time synchronization. The orchestrator starts and manages a pool of mock API instances exposed on subdomains (such as `users.mockoon.company.com`) or subpaths (`mockoon.company.com/mocks/users`). Application state, users, settings, and mock data persist in the mounted `/data` volume.

Mockoon Pro is built for **private and isolated networks**. License validation is 100% offline with zero phoning home, no outbound internet access is required, and no telemetry or analytics are collected. All mock definitions, user accounts, and credentials remain entirely on your own infrastructure.

> 💡 Outbound access is still required for certain Mockoon features, like [callbacks](docs:callbacks/overview) or [proxying requests](docs:server-configuration/proxy-mode) to external APIs.

## Application release compatibility

Mockoon Pro is compatible starting from Mockoon [Desktop version 9.9.0](/releases/9.9.0/). Versioning of Mockoon Pro is aligned with the Desktop application, ensuring compatibility between the two.

The [embedded web application](pro-docs:clients/embedded-web-application) is always compatible with the corresponding version of Mockoon Pro, ensuring a seamless experience for your team.

Below is a table listing the first Desktop application version supporting each Mockoon Pro feature:

| Pro feature                                                                                                   | Release version                 |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| Connect to a self-hosted Mockoon Pro instance                                                                 | [>= v9.9.0](/releases/9.9.0/)   |
| [Embedded web application](pro-docs:clients/embedded-web-application)                                         | [>= v9.9.0](/releases/9.9.0/)   |
| [Data synchronization and real-time collaboration](pro-docs:features/data-synchronization-team-collaboration) | [>= v9.9.0](/releases/9.9.0/)   |
| [Self-hosted mock deployments](pro-docs:features/api-mock-deployments)                                        | [>= v9.9.0](/releases/9.9.0/)   |
| [Workspaces and access control](pro-docs:features/workspaces)                                                 | [>= v9.10.0](/releases/9.10.0/) |
| [Path-based routing for deployed mocks](pro-docs:features/api-mock-deployments)                               | [>= v9.11.0](/releases/9.11.0/) |
| [Automation API and direct CLI pulls](pro-docs:features/automation-api)                                       | [>= v9.12.0](/releases/9.12.0/) |
| [Local two-factor authentication (2FA)](pro-docs:administration/authentication#two-factor-authentication-2fa) | [>= v9.12.0](/releases/9.12.0/) |
