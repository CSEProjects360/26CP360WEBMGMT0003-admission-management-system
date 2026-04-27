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
