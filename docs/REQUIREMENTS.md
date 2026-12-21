# Implemented requirements

| ID | Requirement | Actor | Status |
| --- | --- | --- | --- |
| FR-01 | JWT sign-in with disabled-account check | All users | Implemented API |
| FR-02 | Create maintenance request | Reporter | Implemented API/UI prototype |
| FR-03 | View own requests | Reporter | Implemented API |
| FR-04 | Triage and assign technician | Manager/Admin | Implemented API |
| FR-05 | Enforce lifecycle transitions | Manager/Technician | Implemented service |
| FR-06 | View analytical aggregates | Manager/Admin | Implemented API |
| FR-07 | Audit important request actions | Manager/Admin | Implemented service |
| NFR-01 | Responsive, accessible operational UI | All users | Implemented UI |
| NFR-02 | Server-side access control | All users | Implemented API |
| NFR-03 | Input integrity and safe error responses | All users | Implemented API |

## Traceability

| Requirement | Main UI | API | Service/Module | Data Model | Test |
| --- | --- | --- | --- | --- | --- |
| FR-01 | Login (planned client integration) | POST /api/auth/login | auth middleware | User | API authentication tests pending |
| FR-02 | Report an issue | POST /api/requests | request routes | MaintenanceRequest | API request tests pending |
| FR-04 | Requests table | POST /api/requests/:id/assign | request.service | MaintenanceRequest, AuditLog | API authorization tests pending |
| FR-05 | Status badges | POST /api/requests/:id/status | request.service | MaintenanceRequest | transition tests pending |
| FR-06 | Analytics dashboard | GET /api/analytics/overview | aggregation pipeline | MaintenanceRequest | analytics test pending |
