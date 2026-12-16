# Frontend security and OWASP scope

This site is a static React frontend, not a complete security boundary. Its current design avoids accounts, APIs, payments and persistent enquiry storage. It applies browser-side security measures, but a frontend by itself cannot establish OWASP Top 10 coverage or guarantee a secure deployment.

## Controls in this release

- React renders content as text; project and service content is local typed data. Do not introduce `dangerouslySetInnerHTML` for user-provided content.
- The contact form is not connected to a network service. Browser validation and length limits improve usability but are not server-side validation.
- External project links use `rel="noopener noreferrer"` with a separate browsing context.
- No analytics, third-party scripts, remote fonts or application credentials are shipped.
- The theme preference is stored in browser local storage only. It is not sent to BCS.
- `vercel.json` defines a restrictive Content Security Policy, frame protections, content-type and referrer protections, permissions policy, cross-origin opener policy and HSTS.
- npm dependencies are committed with `package-lock.json`; CI installs reproducibly and runs type checks and a production build.
- The site uses semantic links and forms, explicit labels, visible focus, reduced-motion support and accessible theme/navigation controls.

## OWASP Top 10 work still required

These are system-level responsibilities that cannot be completed in this frontend-only release:

1. **Access control:** no authenticated or privileged resources exist here. A future API must enforce authorization on every request and enforce tenant boundaries server-side.
2. **Security configuration:** review production headers, DNS, deployment permissions, preview environments, secrets, and provider settings after Vercel setup. Adjust CSP only for documented and reviewed integrations.
3. **Software supply chain:** keep the npm lockfile, CI, dependency review and update process current; audit production and development dependencies regularly.
4. **Cryptography:** use HTTPS in production; keep secret keys out of browser bundles; define encryption, key storage and rotation before adding backend data.
5. **Injection:** validate input again at every server boundary; use parameterized database access and context-aware output encoding in future services.
6. **Secure design:** document data flows, abuse cases, retention and threat models before adding enquiry storage, uploads, payments or business workflows.
7. **Authentication:** there is no login yet. If accounts are introduced, define secure Firebase Authentication flows, recovery, MFA expectations, session lifecycle and server-side token verification.
8. **Data integrity:** protect release and content changes with reviewed pull requests and CI. Verify webhook signatures and trusted sources for any future integrations.
9. **Logging and monitoring:** this static site does not collect application logs or enquiries. A backend must add privacy-conscious audit events, alerting and operational ownership without logging secrets.
10. **Error handling:** current client errors are limited to native form and browser validation. Future endpoints need consistent error responses, safe user messages, server-side diagnostics and explicit failure handling.

Before enabling email delivery, an API, Supabase, Firestore, authentication, file uploads or payment flows, add server-side validation, abuse controls, authorization tests, secret management, data-retention rules, backup/recovery, monitoring and a security review. Do not put secret keys in frontend environment variables or `VITE_` variables.

This document is an implementation boundary and checklist, not a claim of certification or complete OWASP compliance.
