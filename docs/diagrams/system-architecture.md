# System Architecture Diagram

```mermaid
flowchart LR
  User[User Browser] --> Frontend[HTML + Tailwind]
  Frontend --> API[Laravel REST API]
  API --> DB[(SQLite)]
  API --> Swagger[Swagger Docs]
  API --> Auth[JWT Auth]
```
