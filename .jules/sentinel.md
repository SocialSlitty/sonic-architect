## 2024-05-23 - Missing File Input Validation
**Vulnerability:** The application accepts any file upload without validation on size or type.
**Learning:** Even client-side apps need input validation to prevent browser crashes (DoS) and API abuse.
**Prevention:** Always validate `file.size` and `file.type` before processing or sending to an API.

## 2025-12-25 - Added Content Security Policy (CSP)
**Vulnerability:** Missing CSP headers/meta tags allowed potential XSS and data exfiltration from unauthorized origins.
**Learning:** Even with careful coding, XSS is a constant threat. CSP provides a necessary defense-in-depth layer.
**Prevention:** Added a strict CSP meta tag in `index.html` limiting script, style, font, and connection origins to known trusted sources (Self, Tailwind CDN, Google Fonts, Gemini API, esm.sh).
