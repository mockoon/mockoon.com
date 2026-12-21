---
title: Requests logging
meta:
  title: Mock API requests logging
  description: Learn how to access requests and responses logs or record your REST API servers calls for easier debugging
order: 700
---

# Requests logging

---

## Accessing the logs

For easier debugging, Mockoon **records all entering requests**, all the corresponding **outgoing responses**, and triggered **callbacks** for each of your mock APIs. To access an environment's log, click on the "Logs" tab at the top of the window:

![click the logs tab{963x160}](docs-img:open-logs.png)

> 💡 You can also **retrieve the logs programmatically** using the [admin API](docs:admin-api/transaction-logs) when running your mock with the desktop application, the CLI or the serverless library.

## Logs content

The list shows all intercepted requests and how Mockoon answered to them, as well as outgoing [callback](docs:callbacks/overview) calls triggered by your route responses.
Please note that all incoming requests are intercepted, even the `/favicon` request made by the browser.
Each record contains the request and response information (or error details with status `0` if a callback request failed). This includes the complete list of headers, route params, query params, and body in raw format.

You can also filter the logs list by type (**All**, **Routes**, or **Callbacks**).

![view of the logs filtering options{1219x729}](docs-img:logs-filtering.png)

## Logs metadata

You can also easily see if a request has been caught by Mockoon (record shows a green tick), has been passed to another URL if the [proxy mode](docs:server-configuration/proxy-mode) is activated (record shows a shield icon), or corresponds to an outgoing [callback](docs:callbacks/overview) call (record shows an outgoing arrow icon):

![view of the logs metadata{1219x729}](docs-img:logs-metadata-view.png)

## File logging

Mockoon records all transactions in the [logs file](docs:mockoon-data-files/settings-and-logs#application-logs) in JSON format:

```json
{
  "app": "mockoon-server",
  "level": "info",
  "message": "Transaction recorded",
  "timestamp": "2023-06-29T09:40:01.772Z"
  "environmentName": "Demo API",
  "environmentUUID": "6a5ccd5b-fd28-471a-bbdc-cbbd7ea54157",
  "requestMethod": "GET",
  "requestPath": "/test",
  "requestProxied": false,
  "responseStatus": 200,
}
```

You can also enable full transaction logging in the application settings by checking the "Log the full transactions" checkbox in the settings dialog.

When using this option, logs will contain the full transaction (request and response) with the same information you can see in the desktop application "Logs" tab:

```json
{
  "app": "mockoon-server",
  "level": "info",
  "message": "Transaction recorded",
  "timestamp": "2023-06-29T09:02:09.801Z",
  "environmentName": "Demo API",
  "environmentUUID": "d682bfab-52aa-4ec5-a3a5-853e6d3950cc",
  "requestMethod": "GET",
  "requestPath": "/test",
  "requestProxied": false,
  "responseStatus": 200,
  "transaction": {
    "proxied": false,
    "request": {
      "body": "{}",
      "headers": [{ "key": "accept", "value": "*/*" }],
      "method": "GET",
      "params": [],
      "query": "",
      "queryParams": {},
      "route": "/test",
      "urlPath": "/test"
    },
    "response": {
      "body": "{}",
      "headers": [{ "key": "content-type", "value": "application/json; charset=utf-8" }],
      "statusCode": 200,
      "statusMessage": "OK"
    },
    "routeResponseUUID": "173e37f8-7edd-4ca4-9244-32ca14eeb158",
    "routeUUID": "03a3f8de-7a4e-4dd1-a008-719e6165207c"
  }
}
```

> ⚠️ Enabling this option will generate a lot of logs and can quickly fill up your disk space. Use it with caution.

## Redaction of sensitive data in logs

While the complete request and response information is available in the desktop application "Logs" tab, transaction logs stored in the log files (see above), returned by the [admin API endpoints](docs:admin-api/transaction-logs), or output by the CLI with the `--log-transactions` flag, automatically redact known-sensitive headers (`authorization`, `proxy-authorization`, `cookie`, `set-cookie`, `x-api-key`, `api-key`, `x-auth-token`). For `authorization` / `proxy-authorization`, the auth scheme is preserved (e.g. `Bearer [REDACTED]`).
