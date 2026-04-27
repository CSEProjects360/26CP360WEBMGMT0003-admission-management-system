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
