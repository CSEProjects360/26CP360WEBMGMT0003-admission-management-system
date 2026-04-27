# Admission Management System Project Report

Generated on 2026-04-27.

# Synopsis

## Project Title

Admission Management System

## Project Category

Management

## Synopsis

Admission Management System is a web-based management system designed to help users manage Admission Learners, Admission Instructors, Admission Course Batches, Admission Assessments, and Admission Fee Ledgers through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the admission domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Enroll Learner: Enroll Learner for admission management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for admission management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for admission management with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Admission Learners
- Admission Instructors
- Admission Course Batches
- Admission Assessments
- Admission Fee Ledgers
- Enroll Learner
- Record Attendance
- Publish Academic Report
- Reports
- Audit Trail

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: Laravel
- Database: SQLite
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Admission Learners: Admission Learner Code, Admission Learner Name, Admission Category, Education Management Owner, Admission Learner Status, Admission Roll Number, Admission Class / Batch, Admission Guardian Name
- Admission Instructors: Admission Instructor Code, Admission Instructor Name, Admission Category, Education Management Owner, Admission Instructor Status, Admission Employee Number, Admission Subject, Admission Department
- Admission Course Batches: Admission CourseBatch Code, Admission CourseBatch Name, Admission Category, Education Management Owner, Admission CourseBatch Status, Admission Batch Code, Admission Course Name, Admission Schedule
- Admission Assessments: Admission Assessment Code, Admission Assessment Name, Admission Category, Education Management Owner, Admission Assessment Status, Admission Assessment Number, Admission Assessment Type, Admission Marks
- Admission Fee Ledgers: Admission FeeLedger Code, Admission FeeLedger Name, Admission Category, Education Management Owner, Admission FeeLedger Status, Admission Receipt Number, Admission Amount, Admission Payment Status

## Domain Workflows

- Enroll Learner: Verify Admission Details -> Assign Batch -> Collect Documents -> Confirm Enrollment
- Record Attendance: Select Batch -> Mark Present Learners -> Review Absentees -> Save Attendance
- Publish Academic Report: Collect Assessments -> Calculate Result -> Review Performance -> Publish Report

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```


---

# Abstract

Admission Management System is developed to simplify and digitize the daily operations of a admission management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Admission Learners, Admission Instructors, Admission Course Batches, Admission Assessments, and Admission Fee Ledgers with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses HTML + Tailwind to provide a clean student-friendly dashboard, while the backend uses Laravel to expose REST APIs documented through Swagger. SQLite stores structured data such as Admission Learners, Admission Instructors, Admission Course Batches, Admission Assessments, and Admission Fee Ledgers and configured domain workflows.

The project includes seed data based on domain records with code, title, description, and status, staff users and administrators, and Enroll Learner, Record Attendance, Publish Academic Report. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the admission domain often manage Admission Learners, Admission Instructors, Admission Course Batches, Admission Assessments, and Admission Fee Ledgers using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Admission Learners takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Enroll Learner and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Admission Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Admission Learners, Admission Instructors, Admission Course Batches, Admission Assessments, and Admission Fee Ledgers in a structured and reliable way.


---

# Objectives

The main objective of Admission Management System is to build a complete and easy-to-understand management system for the admission domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Admission Learners, Admission Instructors, Admission Course Batches, Admission Assessments, and Admission Fee Ledgers using CRUD operations.
- Store all project data in SQLite.
- Provide dashboard statistics such as Total Learners, Active Instructors, Open Assessments, and Pending Fees.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using Laravel.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Admission Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Admission Management System.
- The system shall allow users to create, view, update, and delete Admission Learners, Admission Instructors, Admission Course Batches, Admission Assessments, and Admission Fee Ledgers.
- The system shall support searching and filtering Admission Learners.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- SQLite, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: HTML + Tailwind
- Backend framework: Laravel
- Database: SQLite
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Admission Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Admission Learners, Admission Instructors, Admission Course Batches, Admission Assessments, and Admission Fee Ledgers statistics, insight panels, and domain workflow status.
- Admission Learners: Manages admission learners with admission learner code, admission learner name, admission category, education management owner, admission learner status, admission roll number, admission class / batch, admission guardian name.
- Admission Instructors: Manages admission instructors with admission instructor code, admission instructor name, admission category, education management owner, admission instructor status, admission employee number, admission subject, admission department.
- Admission Course Batches: Manages admission course batches with admission coursebatch code, admission coursebatch name, admission category, education management owner, admission coursebatch status, admission batch code, admission course name, admission schedule.
- Admission Assessments: Manages admission assessments with admission assessment code, admission assessment name, admission category, education management owner, admission assessment status, admission assessment number, admission assessment type, admission marks.
- Admission Fee Ledgers: Manages admission fee ledgers with admission feeledger code, admission feeledger name, admission category, education management owner, admission feeledger status, admission receipt number, admission amount, admission payment status.
- Enroll Learner: Supports workflow steps such as Verify Admission Details, Assign Batch, Collect Documents, Confirm Enrollment.
- Record Attendance: Supports workflow steps such as Select Batch, Mark Present Learners, Review Absentees, Save Attendance.
- Publish Academic Report: Supports workflow steps such as Collect Assessments, Calculate Result, Review Performance, Publish Report.
- Reports: Provides summary views for Admission Learners, Admission Instructors, Admission Course Batches, Admission Assessments, and Admission Fee Ledgers and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

## Domain Entities

- Admission Learners: Admission Learner Code, Admission Learner Name, Admission Category, Education Management Owner, Admission Learner Status, Admission Roll Number, Admission Class / Batch, Admission Guardian Name
- Admission Instructors: Admission Instructor Code, Admission Instructor Name, Admission Category, Education Management Owner, Admission Instructor Status, Admission Employee Number, Admission Subject, Admission Department
- Admission Course Batches: Admission CourseBatch Code, Admission CourseBatch Name, Admission Category, Education Management Owner, Admission CourseBatch Status, Admission Batch Code, Admission Course Name, Admission Schedule
- Admission Assessments: Admission Assessment Code, Admission Assessment Name, Admission Category, Education Management Owner, Admission Assessment Status, Admission Assessment Number, Admission Assessment Type, Admission Marks
- Admission Fee Ledgers: Admission FeeLedger Code, Admission FeeLedger Name, Admission Category, Education Management Owner, Admission FeeLedger Status, Admission Receipt Number, Admission Amount, Admission Payment Status

## Domain Workflows

- Enroll Learner: Verify Admission Details -> Assign Batch -> Collect Documents -> Confirm Enrollment
- Record Attendance: Select Batch -> Mark Present Learners -> Review Absentees -> Save Attendance
- Publish Academic Report: Collect Assessments -> Calculate Result -> Review Performance -> Publish Report

## Dashboard Statistics

- Total Learners
- Active Instructors
- Open Assessments
- Pending Fees

## Unique Domain Features

- Enroll Learner: Enroll Learner for admission management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for admission management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for admission management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Enroll Learner, Record Attendance, Publish Academic Report


---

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


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Admission Learners]
  ManageWorkflow[Run Enroll Learner]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as SQLite

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Admission Learners
  UI->>API: POST /api/domain/AdmissionLearner
  API->>DB: Save AdmissionLearner
  API-->>UI: Created response
```


---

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


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Learners, Active Instructors, Open Assessments, and Pending Fees are shown |
| TC-004 | Create AdmissionLearner | Open Admission Learners page and submit valid form | New AdmissionLearner entry is created |
| TC-005 | Edit record | Update an existing Admission Learners item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Admission Learners | Search by domain fields | Matching Admission Learners are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents domain records with code, title, description, and status, staff users and administrators, and Enroll Learner, Record Attendance, Publish Academic Report.


---

# Future Scope

Admission Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for SQLite.
- Add approval workflows for important Enroll Learner actions.

## Domain-Specific Enhancements

- Enroll Learner: Enroll Learner for admission management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for admission management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for admission management with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Admission Management System provides a complete full-stack management project for the admission domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Admission Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

