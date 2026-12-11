---
title: 'Security Update: two vulnerabilities patched in v9.12.0'
excerpt: Two denial-of-service vulnerabilities affecting Mockoon runtimes have been disclosed and patched in v9.12.0. We advise all users to update to version >= 9.12.0
date: '2026-12-21'
image: security-update-vulnerability-patched-v9-12-0.png
imageAlt: mockoon logo with shield
imageWidth: 1200
imageHeight: 400
tags:
  - news
  - security
author: guillaume
meta:
  title: 'Security Update: two vulnerabilities patched in v9.12.0'
  description: Two denial-of-service vulnerabilities affecting Mockoon runtimes have been disclosed and patched in v9.12.0. We advise all users to update to version >= 9.12.0
---

We are issuing a security advisory to inform our community about **two vulnerabilities** disclosed through GitHub Security Advisories and patched in Mockoon release [**`9.12.0`**](/releases/9.12.0/):

- [**GHSA-jpvq-q826-25qq**](https://github.com/mockoon/mockoon/security/advisories/GHSA-jpvq-q826-25qq) (**CVE pending**): file descriptor leak in non-templated file serving on `Range` requests.
- [**GHSA-8p32-976c-h892**](https://github.com/mockoon/mockoon/security/advisories/GHSA-8p32-976c-h892) (**CVE pending**): uncaught exceptions in WebSocket cookie and message parsing.

Both issues have been fixed in [**`9.12.0`**](/releases/9.12.0/#security-vulnerabilities-and-hardening). We strongly recommend that all users update as soon as possible.

## Summary

Both vulnerabilities impact **availability (denial of service)** in Mockoon server runtimes when exposed to untrusted clients:

1. The first vulnerability affects routes serving non-templated files, where HTTP requests containing a `Range` header could leak open file descriptors until the server process exhausts its operating system limit and crashes.
2. The second vulnerability affects WebSocket routes, where a malformed `Cookie` header during the upgrade handshake or a malformed JSON/XML WebSocket message could trigger an uncaught exception and terminate the Node.js process.

Neither issue involves confidentiality or integrity impact.

## Vulnerability 1: file descriptor leak on Range requests

The advisory [**GHSA-jpvq-q826-25qq**](https://github.com/mockoon/mockoon/security/advisories/GHSA-jpvq-q826-25qq) (**CVE pending**) affects `@mockoon/commons-server` versions `5.1.0` through `9.11.0` when serving file responses without templating (such as binary files or routes with templating disabled).

Before `9.12.0`, the non-templated file-serving path opened a read stream before inspecting the `Range` header, and then created additional streams or returned early on invalid ranges without destroying the earlier stream instances. In addition, asynchronous stream errors had no error handler attached, allowing file-descriptor exhaustion (`EMFILE`) to terminate the Node.js process.

The fix in `9.12.0` validates the `Range` header before opening a single stream, destroys the stream if the HTTP response closes prematurely, and handles stream errors gracefully without crashing the server.

## How could Vulnerability 1 be exploited?

This issue only affects mock servers that expose at least one route configured to serve a file without templating (either a binary/non-templated file type or a route with templating disabled). Routes serving inline bodies, data buckets, or templated text files are not affected.

In an affected deployment, an unauthenticated client could send repeated HTTP requests with valid, unsatisfiable, or malformed `Range` headers to accumulate open file descriptors until the server reaches its descriptor limit and stops responding.

## Vulnerability 2: uncaught exceptions in WebSocket request and message parsing

The advisory [**GHSA-8p32-976c-h892**](https://github.com/mockoon/mockoon/security/advisories/GHSA-8p32-976c-h892) (**CVE pending**) affects `@mockoon/commons-server` versions up to `9.11.0` on mock servers exposing WebSocket routes.

Because WebSocket upgrade and message handlers run outside Express's HTTP error middleware, two unguarded parsing paths could throw unhandled exceptions:

- `parseCookies` called `decodeURIComponent` without error handling during WebSocket request conversion, allowing a malformed `Cookie` header (such as invalid percent-encoding) on an upgrade request to throw an uncaught `URIError`.
- `parseByContentType` called `JSON.parse` and `xml2js` without error handling based on the client-supplied `Content-Type` header, allowing a single malformed JSON or XML WebSocket frame to throw an uncaught exception.

The fix in `9.12.0` wraps both parsing paths with safe fallbacks to the raw value, preventing malformed inputs from crashing the server process.

## How could Vulnerability 2 be exploited?

This issue affects mock servers exposing at least one WebSocket route to untrusted clients. An unauthenticated client could send a single WebSocket upgrade request with a malformed `Cookie` header, or open a WebSocket connection with a JSON or XML `Content-Type` header and send an invalid payload, causing the entire Mockoon server process (including all HTTP, CRUD, WebSocket, and Admin API routes) to terminate.

## Is my infrastructure at risk?

The exploitability of these vulnerabilities depends on your setup:

- Risk is highest if your mock server is exposed publicly or to untrusted networks and uses non-templated file serving or WebSocket routes.
- Risk is significant in shared development, CI, staging, or containerized environments where untrusted callers can reach the mock server.
- Risk is lower for local-only, trusted development environments where only trusted clients send requests.

Even in lower-risk scenarios, we recommend updating all runtimes to ensure reliable and resilient request handling.

## Affected versions

Depending on the feature used, affected versions include `@mockoon/commons-server` up to and including `9.11.0` (`>= 5.1.0, <= 9.11.0` for `Range` file-serving).

Applications and packages potentially affected include:

- [**Desktop application**](/download/) when running local mock servers.
- [**CLI**](https://www.npmjs.com/package/@mockoon/cli) (`@mockoon/cli`).
- [**Serverless library**](https://www.npmjs.com/package/@mockoon/serverless) (`@mockoon/serverless`).
- [**Commons server library**](https://www.npmjs.com/package/@mockoon/commons-server) (`@mockoon/commons-server`).

## Patched version and mitigation

Both vulnerabilities are fixed in version [**`9.12.0`**](/releases/9.12.0/) and later.

We urge all users to **update to version `9.12.0` or newer immediately**, especially for exposed or shared deployments. You can [download the latest desktop version](/download/) or update packages from NPM:

`npm install @mockoon/cli@latest @mockoon/serverless@latest`

If you cannot upgrade immediately, restrict network access to exposed mock servers, strip the `Range` header at a reverse proxy, or disable exposed WebSocket routes until you can update.
