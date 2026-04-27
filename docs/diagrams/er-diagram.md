# ER Diagram

This ER diagram describes the main database relationships for Admission Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Admission Learners, Admission Instructors, Admission Course Batches, Admission Assessments, Admission Fee Ledgers. Key fields include Admission Learners with Admission Learner Code, Admission Learner Name, Admission Category, Education Management Owner, Admission Learner Status, Admission Roll Number, Admission Class / Batch, Admission Guardian Name; Admission Instructors with Admission Instructor Code, Admission Instructor Name, Admission Category, Education Management Owner, Admission Instructor Status, Admission Employee Number, Admission Subject, Admission Department; Admission Course Batches with Admission CourseBatch Code, Admission CourseBatch Name, Admission Category, Education Management Owner, Admission CourseBatch Status, Admission Batch Code, Admission Course Name, Admission Schedule; Admission Assessments with Admission Assessment Code, Admission Assessment Name, Admission Category, Education Management Owner, Admission Assessment Status, Admission Assessment Number, Admission Assessment Type, Admission Marks; Admission Fee Ledgers with Admission FeeLedger Code, Admission FeeLedger Name, Admission Category, Education Management Owner, Admission FeeLedger Status, Admission Receipt Number, Admission Amount, Admission Payment Status.

## Entity Field Summary

- Admission Learners: Admission Learner Code, Admission Learner Name, Admission Category, Education Management Owner, Admission Learner Status, Admission Roll Number, Admission Class / Batch, Admission Guardian Name
- Admission Instructors: Admission Instructor Code, Admission Instructor Name, Admission Category, Education Management Owner, Admission Instructor Status, Admission Employee Number, Admission Subject, Admission Department
- Admission Course Batches: Admission CourseBatch Code, Admission CourseBatch Name, Admission Category, Education Management Owner, Admission CourseBatch Status, Admission Batch Code, Admission Course Name, Admission Schedule
- Admission Assessments: Admission Assessment Code, Admission Assessment Name, Admission Category, Education Management Owner, Admission Assessment Status, Admission Assessment Number, Admission Assessment Type, Admission Marks
- Admission Fee Ledgers: Admission FeeLedger Code, Admission FeeLedger Name, Admission Category, Education Management Owner, Admission FeeLedger Status, Admission Receipt Number, Admission Amount, Admission Payment Status
