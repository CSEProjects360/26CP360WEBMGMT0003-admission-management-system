# API Documentation

The backend exposes REST APIs for Admission Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/AdmissionLearner` | List Admission Learners |
| POST | `/api/domain/AdmissionLearner` | Create Admission Learners entry |
| GET | `/api/domain/AdmissionInstructor` | List Admission Instructors |
| POST | `/api/domain/AdmissionInstructor` | Create Admission Instructors entry |
| GET | `/api/domain/AdmissionCourseBatch` | List Admission Course Batches |
| POST | `/api/domain/AdmissionCourseBatch` | Create Admission Course Batches entry |
| GET | `/api/domain/AdmissionAssessment` | List Admission Assessments |
| POST | `/api/domain/AdmissionAssessment` | Create Admission Assessments entry |
| GET | `/api/domain/AdmissionFeeLedger` | List Admission Fee Ledgers |
| POST | `/api/domain/AdmissionFeeLedger` | Create Admission Fee Ledgers entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
