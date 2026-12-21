# Architecture reference

FacilityFlow uses a modular-monolith design. The React/Vinext client provides presentation and interaction. The Express API owns authorization, validation, lifecycle rules, aggregation, audit records, and persistence. Mongoose maps domain documents to MongoDB.

The implemented API boundaries are `/api/auth`, `/api/requests`, and `/api/analytics`. Authentication and authorization are middleware concerns; controllers/routes coordinate requests; services encapsulate transitions and auditing; models own persistence constraints and indexes.

The frontend can be hosted separately from the API. In production the browser communicates via HTTPS to a Node/Express deployment, which connects to MongoDB. Vite is only a development server.
