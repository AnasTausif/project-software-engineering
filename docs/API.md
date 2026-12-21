# API reference

All responses use `{ success, data?, message?, errors? }`. Authentication uses an `Authorization: Bearer <JWT>` header.

| Method | Endpoint | Roles | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | Public | Verify bcrypt password and issue a JWT |
| GET | `/api/requests` | All authenticated | Reporter sees own requests; staff see all |
| POST | `/api/requests` | All authenticated | Create a validated maintenance request |
| GET | `/api/requests/:id` | Owner/staff | Fetch request with ownership check |
| POST | `/api/requests/:id/assign` | Manager, Admin | Assign a technician and record audit event |
| POST | `/api/requests/:id/status` | Owner/assigned tech/staff | Apply a permitted lifecycle transition |
| GET | `/api/analytics/overview` | Manager, Admin | Aggregated request status/category counts |

The API intentionally returns no password hashes or authentication secrets.
