## 2024-05-23 - Missing File Input Validation
**Vulnerability:** The application accepts any file upload without validation on size or type.
**Learning:** Even client-side apps need input validation to prevent browser crashes (DoS) and API abuse.
**Prevention:** Always validate `file.size` and `file.type` before processing or sending to an API.

## 2025-05-21 - Missing Content Security Policy
**Vulnerability:** The application was missing a Content Security Policy (CSP), leaving it vulnerable to XSS and data exfiltration.
**Learning:** React/Vite apps are not secure by default against XSS. CSP is a critical defense-in-depth layer.
**Prevention:** Always include a strict CSP meta tag or header, explicitly defining allowed sources for scripts, styles, and connections.
