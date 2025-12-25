## 2024-05-23 - Missing File Input Validation
**Vulnerability:** The application accepts any file upload without validation on size or type.
**Learning:** Even client-side apps need input validation to prevent browser crashes (DoS) and API abuse.
**Prevention:** Always validate `file.size` and `file.type` before processing or sending to an API.

## 2025-12-25 - Added Content Security Policy (CSP)
**Vulnerability:** Missing CSP headers/meta tags allowed potential XSS and data exfiltration from unauthorized origins.
**Learning:** Even with careful coding, XSS is a constant threat. CSP provides a necessary defense-in-depth layer.
**Prevention:** Added a strict CSP meta tag in `index.html` with the following protections:
- **script-src**: Uses SHA-256 hash for inline importmap, allowing only scripts from self, Tailwind CDN, and esm.sh
- **style-src**: Allows self, unsafe-inline (required for Tailwind CDN), and Google Fonts
- **font-src**: Restricts to Google Fonts CDN only
- **connect-src**: Allows API calls to self, esm.sh, and Gemini API
- **img-src/media-src**: Allows self, data URIs, and blob URLs for user-uploaded content
- **Additional hardening**: Added object-src 'none', base-uri 'self', form-action 'self', and frame-ancestors 'none'

**Known Limitation:** The use of Tailwind CDN requires `'unsafe-inline'` in style-src. For maximum security, consider migrating to build-time Tailwind CSS in the future.
