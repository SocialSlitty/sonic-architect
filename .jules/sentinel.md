## 2024-05-23 - Missing File Input Validation
**Vulnerability:** The application accepts any file upload without validation on size or type.
**Learning:** Even client-side apps need input validation to prevent browser crashes (DoS) and API abuse.
**Prevention:** Always validate `file.size` and `file.type` before processing or sending to an API.

## 2024-05-24 - CSP Implementation Challenges
**Vulnerability:** Application lacked Content Security Policy (CSP), exposing it to XSS and data exfiltration.
**Learning:** Modern frontend tooling (Vite, Tailwind via CDN, Import Maps) requires specific CSP relaxations.
**Prevention:**
1. Use `script-src 'unsafe-inline' 'unsafe-eval'` for dev tools and CDN-based runtime compilation.
2. Explicitly whitelist CDN domains (`esm.sh`, `cdn.tailwindcss.com`).
3. Allow `ws:` for HMR in development.
4. Allow `blob:` and `data:` for media processing.
