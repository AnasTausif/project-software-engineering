# Security controls

Implemented controls include bcrypt password hashing, short-lived JWT bearer authentication, server-enforced role checks, reporter ownership checks, Zod request validation, Helmet headers, controlled CORS, login rate limiting, safe JSON size limits, safe error responses, disabled-account enforcement, indexed/whitelisted Mongoose query paths, and an audit-log service that excludes passwords and tokens.

The current prototype is not claimed to be perfectly secure. Production hardening should add refresh-token rotation, CSRF design if cookies are adopted, malware scanning/object storage for uploads, centrally managed secrets, monitoring, backups, dependency scanning, and penetration testing.
