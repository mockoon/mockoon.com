---
title: Automation API
meta:
  title: Automation API in Mockoon Pro
  description: Reference documentation for the Mockoon Pro Automation API to list synchronized environments, download saved definitions, and discover running mock deployments.
order: 303
---

# Automation API

> 🔌 **Base URL:** `https://mockoon.company.com/api/v1`

---

Mockoon Pro exposes a read-only **Automation API** to list synchronized mock environments, download saved Mockoon JSON definitions, and retrieve the URLs of running deployments from scripts and CI/CD pipelines.

Replace `mockoon.company.com` with your Mockoon Pro dashboard domain. Always send requests to the main dashboard hostname—even when deployed mocks use subdomains (`https://{subdomain}.mockoon.company.com`) or path-based routing (`https://mockoon.company.com/mocks/{subdomain}`).

All responses are returned as `application/json`, and authenticated endpoints include `Cache-Control: no-store`.

## Authentication

Protected endpoints require a Mockoon Pro **automation token** (`mkn_pro_sk_...`) passed in the `Authorization` HTTP header:

```http
Authorization: Bearer mkn_pro_sk_0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
```

> ⚠️ Personal user login and session tokens are not accepted by the Automation API and return `401 Unauthorized`.

See [Automation accounts](pro-docs:administration/authentication#automation-accounts) for how to create an account, grant workspace access, and manage its token.

### Scopes (access rights)

| Scope               | Dashboard access right | Allowed endpoints                                           |
| ------------------- | ---------------------- | ----------------------------------------------------------- |
| `environments:read` | **Read environments**  | `GET /api/v1/environments`, `GET /api/v1/environments/{id}` |

---

## Endpoints

| Endpoint                                                                                                          | Required scope      | Summary                                                        |
| ----------------------------------------------------------------------------------------------------------------- | ------------------- | -------------------------------------------------------------- |
| <span class="badge text-bg-primary me-1">GET</span> [`/api/v1/environments`](#list-environments)                  | `environments:read` | List saved environments in the token's granted workspaces.     |
| <span class="badge text-bg-primary me-1">GET</span> [`/api/v1/environments/{id}`](#get-an-environment-definition) | `environments:read` | Download the saved Mockoon JSON definition for an environment. |
| <span class="badge text-bg-primary me-1">GET</span> [`/api/v1/openapi.json`](#get-openapi-specification)          | None                | Retrieve the OpenAPI 3.1 specification for this API.           |

### List environments

<div class="card px-4 py-3 my-4 border shadow-sm">
  <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
    <div>
      <span class="badge text-bg-primary me-2">GET</span>
      <code>/api/v1/environments</code>
    </div>
    <div class="small text-gray-700">
      Required scope: <code>environments:read</code>
    </div>
  </div>
</div>

Returns summaries of all saved synchronized environments belonging to the workspaces assigned to the automation account.

**Response array item fields:**

- `id` (`string`, UUID): Unique identifier of the environment.
- `name` (`string`): Display name of the environment.
- `workspaceId` (`integer`): Identifier of the workspace the environment belongs to.
- `url` (`string` or `null`): Base URL of the running mock in your instance's routing mode, or `null` if no deployment is running. Runner credentials are not returned.

Calling a private mock at its `url`, or using its `/mockoon-admin` [Admin API](docs:admin-api/overview), requires that deployment's own API key, not the automation token. See [Instance URL and visibility](pro-docs:features/api-mock-deployments#instance-url-and-visibility).

**Example request:**

```bash
curl --fail --silent --show-error \
  -H "Authorization: Bearer $MOCKOON_AUTOMATION_TOKEN" \
  https://mockoon.company.com/api/v1/environments
```

**Example response (`200 OK`):**

```json
[
  {
    "id": "b7c42d90-6e81-4f3a-9c54-21f8a03e7d12",
    "name": "Payments API",
    "workspaceId": 1,
    "url": "https://mock-payments.mockoon.company.com"
  },
  {
    "id": "e19f08a4-3d12-49b7-8a61-94c5b20d1f88",
    "name": "Users Service",
    "workspaceId": 2,
    "url": null
  }
]
```

### Get an environment definition

<div class="card px-4 py-3 my-4 border shadow-sm">
  <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
    <div>
      <span class="badge text-bg-primary me-2">GET</span>
      <code>/api/v1/environments/{id}</code>
    </div>
    <div class="small text-gray-700">
      Required scope: <code>environments:read</code>
    </div>
  </div>
</div>

Returns the persisted [Mockoon environment JSON](docs:mockoon-data-files/sharing-mock-api-files) definition for a known environment in one of the token's granted workspaces. The response reflects the definition saved to disk—not unsaved in-memory edits or live runtime state from a deployed runner.

**Path parameters:**

- `id` (`string`, UUID, required): UUID of the environment to retrieve, matching `id` from `GET /api/v1/environments`.

**Example request:**

```bash
curl --fail --silent --show-error \
  -H "Authorization: Bearer $MOCKOON_AUTOMATION_TOKEN" \
  https://mockoon.company.com/api/v1/environments/b7c42d90-6e81-4f3a-9c54-21f8a03e7d12 \
  -o payments-api.json
```

**Example response (`200 OK`):**

```json
{
  "uuid": "b7c42d90-6e81-4f3a-9c54-21f8a03e7d12",
  "lastMigration": 33,
  "name": "Payments API",
  "endpointPrefix": "v1",
  "latency": 0,
  "port": 3000,
  "hostname": "",
  "routes": [
    {
      "uuid": "4a12c8f0-91b2-4e7d-a503-6d8e12f90c34",
      "type": "http",
      "method": "get",
      "endpoint": "charges",
      "responses": []
    }
  ],
  "proxyMode": false,
  "headers": [],
  "data": [],
  "callbacks": []
}
```

### Get OpenAPI specification

<div class="card px-4 py-3 my-4 border shadow-sm">
  <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
    <div>
      <span class="badge text-bg-primary me-2">GET</span>
      <code>/api/v1/openapi.json</code>
    </div>
    <div>
      <span class="badge text-bg-success-subtle">No authentication required</span>
    </div>
  </div>
</div>

Returns the OpenAPI `3.1.0` specification describing the Automation API endpoints, schemas, and `AutomationToken` bearer security scheme (including the `x-mockoon-required-scope` extension on protected operations).

**Example request:**

```bash
curl --fail --silent --show-error \
  https://mockoon.company.com/api/v1/openapi.json
```

---

## Using the API in CI/CD

You can [run a Mockoon Pro environment](https://github.com/mockoon/mockoon/blob/main/packages/cli/README.md#run-a-mockoon-pro-environment) directly with the CLI without exporting it to a file. Give the automation account `environments:read` and access to the environment's workspace, then inject its token through your CI secret settings as `MOCKOON_PRO_TOKEN`. The CLI also accepts `--token`, but the environment variable keeps the value out of command-line arguments.

```bash
npx @mockoon/cli start \
  --data "https://mockoon.company.com/api/v1/environments/$MOCKOON_ENV_ID" --port 3000
```

Set `MOCKOON_ENV_ID` to the `id` returned by the environment list, or copy the command from **Run with the CLI** in the environment menu in the desktop or web app. The CLI fetches the saved definition at startup and does not poll Pro for updates.

---

## Status and error codes

Error responses return a JSON payload with `statusCode` and `message`:

```json
{
  "message": "Unauthorized",
  "statusCode": 401
}
```

| Status                                                            | Meaning                                                                                                                                                                                                           |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <span class="badge text-bg-success-subtle">200 OK</span>          | Request succeeded.                                                                                                                                                                                                |
| <span class="badge text-bg-warning">401 Unauthorized</span>       | Missing, malformed, expired, or revoked automation token, all workspaces assigned to the account were removed, or a user login token was supplied instead of an automation token.                                 |
| <span class="badge text-bg-danger-subtle">403 Forbidden</span>    | The automation token lacks `environments:read`, or the Mockoon Pro license is inactive or expired.                                                                                                                |
| <span class="badge text-bg-secondary-subtle">404 Not Found</span> | The environment `id` is not a valid UUID, does not exist, or belongs to a workspace outside the token's granted workspaces (or the request was sent to a mock subdomain rather than the main dashboard hostname). |
