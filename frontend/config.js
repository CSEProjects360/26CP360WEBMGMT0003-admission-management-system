window.PROJECT_CONFIG = {
  "projectName": "admission-management-system",
  "displayName": "Admission Management",
  "shortDescription": "Admission Management for education management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready admission management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Academic Admin",
    "Teacher",
    "Student Coordinator",
    "Account Clerk"
  ],
  "useCases": [
    "Manage admission learners for Admission Management",
    "Track admission instructors and operational ownership",
    "Run enroll learner workflow",
    "Generate admission reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "sidebar-ops",
  "visualIdentity": {
    "icon": "GraduationCap",
    "heroTitle": "Admission Management Workspace",
    "heroSubtitle": "Admission Management workspace for admission learners, admission instructors, admission course batches, admission assessments, guided workflows, reports, and audit history.",
    "vectorTitle": "Admission Management vector dashboard",
    "vectorMotifs": [
      "Admission Learners",
      "Admission Instructors",
      "Admission Course Batches",
      "Admission Assessments",
      "Admission Fee Ledgers"
    ],
    "badge": "Academic Major Project",
    "vectorStyle": "education-vector"
  },
  "sidebarGroups": [
    {
      "group": "Academic Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "GraduationCap",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Admission Learners",
          "icon": "UsersRound",
          "route": "/admission-learners",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Admission Instructors",
          "icon": "UserRoundCheck",
          "route": "/admission-instructors",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Admission Course Batches",
          "icon": "BookOpen",
          "route": "/admission-course-batches",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Admission Assessments",
          "icon": "ClipboardCheck",
          "route": "/admission-assessments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Admission Fee Ledgers",
          "icon": "Receipt",
          "route": "/admission-fee-ledgers",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Enroll Learner",
          "icon": "ClipboardCheck",
          "route": "/admission-workflows/enroll-learner",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Record Attendance",
          "icon": "ClipboardCheck",
          "route": "/admission-workflows/record-attendance",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Publish Academic Report",
          "icon": "ClipboardCheck",
          "route": "/admission-workflows/publish-academic-report",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "FileBarChart",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "AdmissionLearner",
      "plural": "Admission Learners",
      "route": "/admission-learners",
      "icon": "UsersRound",
      "fields": [
        {
          "name": "learnerCode",
          "label": "Admission Learner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Admission Learner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Admission Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Admission Learner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "rollNo",
          "label": "Admission Roll Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "className",
          "label": "Admission Class / Batch",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guardianName",
          "label": "Admission Guardian Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Admission Learners",
        "createAction": "Add Admission Learner",
        "intro": "Admission Management uses admission learners to handle admission operations with domain-specific tracking.",
        "searchPlaceholder": "Search admission learners by code, name, category, owner, or status...",
        "emptyState": "No admission learners have been added yet.",
        "successMessage": "Admission Learner saved successfully.",
        "validationMessage": "Please enter valid admission learners details."
      },
      "seed": [
        {
          "learnerCode": "AL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Admission Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "rollNo": "AL-2026-0001",
          "className": "Class 8-A",
          "guardianName": "Aarav Sharma",
          "title": "Admission Semester Enrollment File"
        },
        {
          "learnerCode": "AL-2026-0002",
          "name": "Diya Patel",
          "category": "Admission Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "rollNo": "AL-2026-0002",
          "className": "Class 9-B",
          "guardianName": "Diya Patel",
          "title": "Admission Scholarship Review List"
        },
        {
          "learnerCode": "AL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Admission Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "rollNo": "AL-2026-0003",
          "className": "Batch 2026",
          "guardianName": "Rohan Mehta",
          "title": "Admission Certificate Issue Queue"
        },
        {
          "learnerCode": "AL-2026-0004",
          "name": "Ananya Rao",
          "category": "Admission Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "rollNo": "AL-2026-0004",
          "className": "Grade 10-C",
          "guardianName": "Ananya Rao",
          "title": "Admission Class 10 Science Batch"
        },
        {
          "learnerCode": "AL-2026-0005",
          "name": "Kabir Singh",
          "category": "Admission Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "rollNo": "AL-2026-0005",
          "className": "Class 8-A",
          "guardianName": "Kabir Singh",
          "title": "Admission Semester Enrollment File"
        },
        {
          "learnerCode": "AL-2026-0006",
          "name": "Isha Nair",
          "category": "Admission Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "rollNo": "AL-2026-0006",
          "className": "Class 9-B",
          "guardianName": "Isha Nair",
          "title": "Admission Scholarship Review List"
        },
        {
          "learnerCode": "AL-2026-0007",
          "name": "Arjun Verma",
          "category": "Admission Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "rollNo": "AL-2026-0007",
          "className": "Batch 2026",
          "guardianName": "Arjun Verma",
          "title": "Admission Certificate Issue Queue"
        },
        {
          "learnerCode": "AL-2026-0008",
          "name": "Meera Iyer",
          "category": "Admission Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "rollNo": "AL-2026-0008",
          "className": "Grade 10-C",
          "guardianName": "Meera Iyer",
          "title": "Admission Class 10 Science Batch"
        },
        {
          "learnerCode": "AL-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Admission Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "rollNo": "AL-2026-0009",
          "className": "Class 8-A",
          "guardianName": "Vivaan Joshi",
          "title": "Admission Semester Enrollment File"
        },
        {
          "learnerCode": "AL-2026-0010",
          "name": "Sara Khan",
          "category": "Admission Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "rollNo": "AL-2026-0010",
          "className": "Class 9-B",
          "guardianName": "Sara Khan",
          "title": "Admission Scholarship Review List"
        }
      ]
    },
    {
      "name": "AdmissionInstructor",
      "plural": "Admission Instructors",
      "route": "/admission-instructors",
      "icon": "UserRoundCheck",
      "fields": [
        {
          "name": "instructorCode",
          "label": "Admission Instructor Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Admission Instructor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Admission Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Admission Instructor Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "employeeNo",
          "label": "Admission Employee Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "subject",
          "label": "Admission Subject",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Admission Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Admission Instructors",
        "createAction": "Manage Admission Instructor",
        "intro": "Admission Management uses admission instructors to handle admission operations with domain-specific tracking.",
        "searchPlaceholder": "Search admission instructors by code, name, category, owner, or status...",
        "emptyState": "No admission instructors have been added yet.",
        "successMessage": "Admission Instructor saved successfully.",
        "validationMessage": "Please enter valid admission instructors details."
      },
      "seed": [
        {
          "instructorCode": "AI-2026-0001",
          "name": "Aarav Sharma",
          "category": "Admission Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "employeeNo": "AI-2026-0001",
          "subject": "Northstar Operations Admission Instructor",
          "department": "Admission Operations",
          "title": "Admission Semester Enrollment File"
        },
        {
          "instructorCode": "AI-2026-0002",
          "name": "Diya Patel",
          "category": "Admission Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "employeeNo": "AI-2026-0002",
          "subject": "Greenfield Services Admission Instructor",
          "department": "Admission Service",
          "title": "Admission Scholarship Review List"
        },
        {
          "instructorCode": "AI-2026-0003",
          "name": "Rohan Mehta",
          "category": "Admission Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "employeeNo": "AI-2026-0003",
          "subject": "BluePeak Solutions Admission Instructor",
          "department": "Admission Review",
          "title": "Admission Certificate Issue Queue"
        },
        {
          "instructorCode": "AI-2026-0004",
          "name": "Ananya Rao",
          "category": "Admission Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "employeeNo": "AI-2026-0004",
          "subject": "MetroCare Group Admission Instructor",
          "department": "Admission Support",
          "title": "Admission Class 10 Science Batch"
        },
        {
          "instructorCode": "AI-2026-0005",
          "name": "Kabir Singh",
          "category": "Admission Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "employeeNo": "AI-2026-0005",
          "subject": "Sunrise Associates Admission Instructor",
          "department": "Admission Operations",
          "title": "Admission Semester Enrollment File"
        },
        {
          "instructorCode": "AI-2026-0006",
          "name": "Isha Nair",
          "category": "Admission Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "employeeNo": "AI-2026-0006",
          "subject": "Vertex Admin Office Admission Instructor",
          "department": "Admission Service",
          "title": "Admission Scholarship Review List"
        }
      ]
    },
    {
      "name": "AdmissionCourseBatch",
      "plural": "Admission Course Batches",
      "route": "/admission-course-batches",
      "icon": "BookOpen",
      "fields": [
        {
          "name": "courseBatchCode",
          "label": "Admission CourseBatch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Admission CourseBatch Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Admission Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Admission CourseBatch Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "batchCode",
          "label": "Admission Batch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "courseName",
          "label": "Admission Course Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "schedule",
          "label": "Admission Schedule",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Admission Course Batches",
        "createAction": "Manage Admission CourseBatch",
        "intro": "Admission Management uses admission course batches to handle admission operations with domain-specific tracking.",
        "searchPlaceholder": "Search admission course batches by code, name, category, owner, or status...",
        "emptyState": "No admission course batches have been added yet.",
        "successMessage": "Admission Course Batch saved successfully.",
        "validationMessage": "Please enter valid admission course batches details."
      },
      "seed": [
        {
          "courseBatchCode": "ACB-2026-0001",
          "name": "Class 8-A",
          "category": "Admission Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "batchCode": "ACB-2026-0001",
          "courseName": "Aarav Sharma",
          "schedule": "Northstar Operations Admission Course Batche 1",
          "title": "Admission Semester Enrollment File"
        },
        {
          "courseBatchCode": "ACB-2026-0002",
          "name": "Class 9-B",
          "category": "Admission Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "batchCode": "ACB-2026-0002",
          "courseName": "Diya Patel",
          "schedule": "Greenfield Services Admission Course Batche 2",
          "title": "Admission Scholarship Review List"
        },
        {
          "courseBatchCode": "ACB-2026-0003",
          "name": "Batch 2026",
          "category": "Admission Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "batchCode": "ACB-2026-0003",
          "courseName": "Rohan Mehta",
          "schedule": "BluePeak Solutions Admission Course Batche 3",
          "title": "Admission Certificate Issue Queue"
        },
        {
          "courseBatchCode": "ACB-2026-0004",
          "name": "Grade 10-C",
          "category": "Admission Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "batchCode": "ACB-2026-0004",
          "courseName": "Ananya Rao",
          "schedule": "MetroCare Group Admission Course Batche 4",
          "title": "Admission Class 10 Science Batch"
        },
        {
          "courseBatchCode": "ACB-2026-0005",
          "name": "Class 8-A",
          "category": "Admission Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "batchCode": "ACB-2026-0005",
          "courseName": "Kabir Singh",
          "schedule": "Sunrise Associates Admission Course Batche 5",
          "title": "Admission Semester Enrollment File"
        },
        {
          "courseBatchCode": "ACB-2026-0006",
          "name": "Class 9-B",
          "category": "Admission Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "batchCode": "ACB-2026-0006",
          "courseName": "Isha Nair",
          "schedule": "Vertex Admin Office Admission Course Batche 6",
          "title": "Admission Scholarship Review List"
        }
      ]
    },
    {
      "name": "AdmissionAssessment",
      "plural": "Admission Assessments",
      "route": "/admission-assessments",
      "icon": "ClipboardCheck",
      "fields": [
        {
          "name": "assessmentCode",
          "label": "Admission Assessment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Admission Assessment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Admission Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Admission Assessment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "assessmentNo",
          "label": "Admission Assessment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "assessmentType",
          "label": "Admission Assessment Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "marks",
          "label": "Admission Marks",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Admission Assessments",
        "createAction": "Manage Admission Assessment",
        "intro": "Admission Management uses admission assessments to handle admission operations with domain-specific tracking.",
        "searchPlaceholder": "Search admission assessments by code, name, category, owner, or status...",
        "emptyState": "No admission assessments have been added yet.",
        "successMessage": "Admission Assessment saved successfully.",
        "validationMessage": "Please enter valid admission assessments details."
      },
      "seed": [
        {
          "assessmentCode": "AA-2026-0001",
          "name": "Aarav Sharma",
          "category": "Admission Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "assessmentNo": "AA-2026-0001",
          "assessmentType": "Admission Operations",
          "marks": "Northstar Operations Admission Assessment 1",
          "title": "Admission Semester Enrollment File"
        },
        {
          "assessmentCode": "AA-2026-0002",
          "name": "Diya Patel",
          "category": "Admission Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "assessmentNo": "AA-2026-0002",
          "assessmentType": "Admission Service",
          "marks": "Greenfield Services Admission Assessment 2",
          "title": "Admission Scholarship Review List"
        },
        {
          "assessmentCode": "AA-2026-0003",
          "name": "Rohan Mehta",
          "category": "Admission Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "assessmentNo": "AA-2026-0003",
          "assessmentType": "Admission Review",
          "marks": "BluePeak Solutions Admission Assessment 3",
          "title": "Admission Certificate Issue Queue"
        },
        {
          "assessmentCode": "AA-2026-0004",
          "name": "Ananya Rao",
          "category": "Admission Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "assessmentNo": "AA-2026-0004",
          "assessmentType": "Admission Support",
          "marks": "MetroCare Group Admission Assessment 4",
          "title": "Admission Class 10 Science Batch"
        },
        {
          "assessmentCode": "AA-2026-0005",
          "name": "Kabir Singh",
          "category": "Admission Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "assessmentNo": "AA-2026-0005",
          "assessmentType": "Admission Operations",
          "marks": "Sunrise Associates Admission Assessment 5",
          "title": "Admission Semester Enrollment File"
        },
        {
          "assessmentCode": "AA-2026-0006",
          "name": "Isha Nair",
          "category": "Admission Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "assessmentNo": "AA-2026-0006",
          "assessmentType": "Admission Service",
          "marks": "Vertex Admin Office Admission Assessment 6",
          "title": "Admission Scholarship Review List"
        }
      ]
    },
    {
      "name": "AdmissionFeeLedger",
      "plural": "Admission Fee Ledgers",
      "route": "/admission-fee-ledgers",
      "icon": "Receipt",
      "fields": [
        {
          "name": "feeLedgerCode",
          "label": "Admission FeeLedger Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Admission FeeLedger Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Admission Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Admission FeeLedger Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "receiptNo",
          "label": "Admission Receipt Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Admission Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Admission Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Admission Fee Ledgers",
        "createAction": "Manage Admission FeeLedger",
        "intro": "Admission Management uses admission fee ledgers to handle admission operations with domain-specific tracking.",
        "searchPlaceholder": "Search admission fee ledgers by code, name, category, owner, or status...",
        "emptyState": "No admission fee ledgers have been added yet.",
        "successMessage": "Admission Fee Ledger saved successfully.",
        "validationMessage": "Please enter valid admission fee ledgers details."
      },
      "seed": [
        {
          "feeLedgerCode": "AFL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Admission Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "receiptNo": "AFL-2026-0001",
          "amount": 1250,
          "paymentStatus": "Active",
          "title": "Admission Semester Enrollment File"
        },
        {
          "feeLedgerCode": "AFL-2026-0002",
          "name": "Diya Patel",
          "category": "Admission Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "receiptNo": "AFL-2026-0002",
          "amount": 2500,
          "paymentStatus": "Pending Review",
          "title": "Admission Scholarship Review List"
        },
        {
          "feeLedgerCode": "AFL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Admission Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "receiptNo": "AFL-2026-0003",
          "amount": 3750,
          "paymentStatus": "Approved",
          "title": "Admission Certificate Issue Queue"
        },
        {
          "feeLedgerCode": "AFL-2026-0004",
          "name": "Ananya Rao",
          "category": "Admission Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "receiptNo": "AFL-2026-0004",
          "amount": 5000,
          "paymentStatus": "In Progress",
          "title": "Admission Class 10 Science Batch"
        },
        {
          "feeLedgerCode": "AFL-2026-0005",
          "name": "Kabir Singh",
          "category": "Admission Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "receiptNo": "AFL-2026-0005",
          "amount": 6250,
          "paymentStatus": "Closed",
          "title": "Admission Semester Enrollment File"
        },
        {
          "feeLedgerCode": "AFL-2026-0006",
          "name": "Isha Nair",
          "category": "Admission Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "receiptNo": "AFL-2026-0006",
          "amount": 7500,
          "paymentStatus": "Escalated",
          "title": "Admission Scholarship Review List"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "EnrollLearner",
      "label": "Enroll Learner",
      "description": "Enroll Learner for admission management with clear steps, ownership, and audit-ready status updates.",
      "route": "/admission-workflows/enroll-learner",
      "steps": [
        "Verify Admission Details",
        "Assign Batch",
        "Collect Documents",
        "Confirm Enrollment"
      ],
      "actions": [
        "Verify Admission Details",
        "Assign Batch",
        "Collect Documents",
        "Confirm Enrollment"
      ],
      "serviceMethod": "enrollLearner",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RecordAttendance",
      "label": "Record Attendance",
      "description": "Record Attendance for admission management with clear steps, ownership, and audit-ready status updates.",
      "route": "/admission-workflows/record-attendance",
      "steps": [
        "Select Batch",
        "Mark Present Learners",
        "Review Absentees",
        "Save Attendance"
      ],
      "actions": [
        "Select Batch",
        "Mark Present Learners",
        "Review Absentees",
        "Save Attendance"
      ],
      "serviceMethod": "recordAttendance",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "PublishAcademicReport",
      "label": "Publish Academic Report",
      "description": "Publish Academic Report for admission management with clear steps, ownership, and audit-ready status updates.",
      "route": "/admission-workflows/publish-academic-report",
      "steps": [
        "Collect Assessments",
        "Calculate Result",
        "Review Performance",
        "Publish Report"
      ],
      "actions": [
        "Collect Assessments",
        "Calculate Result",
        "Review Performance",
        "Publish Report"
      ],
      "serviceMethod": "publishAcademicReport",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "education-admission",
    "sidebarTitle": "Admission Management for education management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "admission-management-system",
    "displayName": "Admission Management",
    "domain": "education-admission",
    "designTemplateId": "education-sidebar-ops",
    "designTemplateName": "Admission Management Sidebar Ops",
    "style": "education-major-project",
    "styleDescription": "Admission Management layout with education-vector visuals and domain-specific controls.",
    "colors": {
      "primary": "#2563eb",
      "accent": "#f59e0b",
      "background": "#f8fafc",
      "surface": "#ffffff",
      "muted": "#dbeafe",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "education-vector",
    "vectorFamily": "education-admission",
    "illustration": {
      "title": "Admission Management visual",
      "motifs": [
        "Admission Learners",
        "Admission Instructors",
        "Admission Course Batches",
        "Admission Assessments"
      ]
    },
    "sidebarVariant": "sidebar-ops",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "sidebar-ops"
    }
  },
  "dashboardTitle": "Admission Management Command Center",
  "dashboardIntro": "Admission Management shows admission learners, admission instructors, admission course batches, admission assessments, workflows, alerts, and reports.",
  "workflowPanelTitle": "Admission Management Workflow Board",
  "tableSearchPlaceholder": "Search admission learners, admission instructors, admission course batches...",
  "emptyState": "No admission learners found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "GraduationCap",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/admission-learners",
      "label": "Admission Learners",
      "icon": "UsersRound",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/admission-instructors",
      "label": "Admission Instructors",
      "icon": "UserRoundCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/admission-course-batches",
      "label": "Admission Course Batches",
      "icon": "BookOpen",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/admission-assessments",
      "label": "Admission Assessments",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/admission-fee-ledgers",
      "label": "Admission Fee Ledgers",
      "icon": "Receipt",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/admission-workflows/enroll-learner",
      "label": "Enroll Learner",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/admission-workflows/record-attendance",
      "label": "Record Attendance",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/admission-workflows/publish-academic-report",
      "label": "Publish Academic Report",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "FileBarChart",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:AdmissionLearner",
      "title": "Total Learners",
      "helper": "count metric from AdmissionLearner",
      "sourceEntity": "AdmissionLearner",
      "metric": "count",
      "value": "37"
    },
    {
      "key": "domain:AdmissionInstructor",
      "title": "Active Instructors",
      "helper": "pendingCount metric from AdmissionInstructor",
      "sourceEntity": "AdmissionInstructor",
      "metric": "pendingCount",
      "value": "48"
    },
    {
      "key": "domain:AdmissionCourseBatch",
      "title": "Open Assessments",
      "helper": "sumValue metric from AdmissionCourseBatch",
      "sourceEntity": "AdmissionCourseBatch",
      "metric": "sumValue",
      "value": "10"
    },
    {
      "key": "domain:AdmissionAssessment",
      "title": "Pending Fees",
      "helper": "todayCount metric from AdmissionAssessment",
      "sourceEntity": "AdmissionAssessment",
      "metric": "todayCount",
      "value": "32"
    }
  ],
  "domainModules": [
    {
      "title": "Admission Learners",
      "description": "Admission Learners module with Admission Learner Code, Admission Learner Name, Admission Category, Education Management Owner.",
      "metric": "35",
      "tone": "blue"
    },
    {
      "title": "Admission Instructors",
      "description": "Admission Instructors module with Admission Instructor Code, Admission Instructor Name, Admission Category, Education Management Owner.",
      "metric": "13",
      "tone": "emerald"
    },
    {
      "title": "Admission Course Batches",
      "description": "Admission Course Batches module with Admission CourseBatch Code, Admission CourseBatch Name, Admission Category, Education Management Owner.",
      "metric": "29",
      "tone": "amber"
    },
    {
      "title": "Admission Assessments",
      "description": "Admission Assessments module with Admission Assessment Code, Admission Assessment Name, Admission Category, Education Management Owner.",
      "metric": "32",
      "tone": "rose"
    },
    {
      "title": "Admission Fee Ledgers",
      "description": "Admission Fee Ledgers module with Admission FeeLedger Code, Admission FeeLedger Name, Admission Category, Education Management Owner.",
      "metric": "33",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Verify Admission Details",
    "Assign Batch",
    "Collect Documents",
    "Confirm Enrollment"
  ],
  "quickActions": [
    "Enroll Learner",
    "Record Attendance",
    "Publish Academic Report"
  ],
  "insightPanels": [
    {
      "title": "Enroll Learner",
      "value": "5",
      "description": "Enroll Learner for admission management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Record Attendance",
      "value": "5",
      "description": "Record Attendance for admission management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Publish Academic Report",
      "value": "18",
      "description": "Publish Academic Report for admission management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "learnerCode",
      "label": "Admission Learner Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Admission Learner Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Admission Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Education Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Admission Learner Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "rollNo",
      "label": "Admission Roll Number",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "className",
      "label": "Admission Class / Batch",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "guardianName",
      "label": "Admission Guardian Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "AdmissionLearner",
    "title": "Admission Learners",
    "route": "/admission-learners",
    "createAction": "Add Admission Learner",
    "intro": "Admission Management uses admission learners to handle admission operations with domain-specific tracking.",
    "searchPlaceholder": "Search admission learners by code, name, category, owner, or status...",
    "emptyState": "No admission learners have been added yet.",
    "fields": [
      {
        "name": "learnerCode",
        "label": "Admission Learner Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Admission Learner Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Admission Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Education Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Admission Learner Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "rollNo",
        "label": "Admission Roll Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "className",
        "label": "Admission Class / Batch",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "guardianName",
        "label": "Admission Guardian Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "learnerCode",
        "label": "Admission Learner Code"
      },
      {
        "key": "name",
        "label": "Admission Learner Name"
      },
      {
        "key": "category",
        "label": "Admission Category"
      },
      {
        "key": "ownerName",
        "label": "Education Management Owner"
      },
      {
        "key": "status",
        "label": "Admission Learner Status"
      },
      {
        "key": "rollNo",
        "label": "Admission Roll Number"
      },
      {
        "key": "className",
        "label": "Admission Class / Batch"
      },
      {
        "key": "guardianName",
        "label": "Admission Guardian Name"
      }
    ]
  },
  "transactionPage": {
    "entityName": "AdmissionInstructor",
    "title": "Admission Instructors",
    "route": "/admission-instructors",
    "createAction": "Manage Admission Instructor",
    "intro": "Admission Management uses admission instructors to handle admission operations with domain-specific tracking.",
    "searchPlaceholder": "Search admission instructors by code, name, category, owner, or status...",
    "emptyState": "No admission instructors have been added yet.",
    "fields": [
      {
        "name": "instructorCode",
        "label": "Admission Instructor Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Admission Instructor Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Admission Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Education Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Admission Instructor Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "employeeNo",
        "label": "Admission Employee Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "subject",
        "label": "Admission Subject",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "department",
        "label": "Admission Department",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "instructorCode",
        "label": "Admission Instructor Code"
      },
      {
        "key": "name",
        "label": "Admission Instructor Name"
      },
      {
        "key": "category",
        "label": "Admission Category"
      },
      {
        "key": "ownerName",
        "label": "Education Management Owner"
      },
      {
        "key": "status",
        "label": "Admission Instructor Status"
      },
      {
        "key": "employeeNo",
        "label": "Admission Employee Number"
      },
      {
        "key": "subject",
        "label": "Admission Subject"
      },
      {
        "key": "department",
        "label": "Admission Department"
      }
    ]
  },
  "entityPages": {
    "AdmissionLearner": {
      "entityName": "AdmissionLearner",
      "title": "Admission Learners",
      "route": "/admission-learners",
      "createAction": "Add Admission Learner",
      "intro": "Admission Management uses admission learners to handle admission operations with domain-specific tracking.",
      "searchPlaceholder": "Search admission learners by code, name, category, owner, or status...",
      "emptyState": "No admission learners have been added yet.",
      "fields": [
        {
          "name": "learnerCode",
          "label": "Admission Learner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Admission Learner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Admission Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Admission Learner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "rollNo",
          "label": "Admission Roll Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "className",
          "label": "Admission Class / Batch",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guardianName",
          "label": "Admission Guardian Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "learnerCode",
          "label": "Admission Learner Code"
        },
        {
          "key": "name",
          "label": "Admission Learner Name"
        },
        {
          "key": "category",
          "label": "Admission Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Admission Learner Status"
        },
        {
          "key": "rollNo",
          "label": "Admission Roll Number"
        },
        {
          "key": "className",
          "label": "Admission Class / Batch"
        },
        {
          "key": "guardianName",
          "label": "Admission Guardian Name"
        }
      ]
    },
    "AdmissionInstructor": {
      "entityName": "AdmissionInstructor",
      "title": "Admission Instructors",
      "route": "/admission-instructors",
      "createAction": "Manage Admission Instructor",
      "intro": "Admission Management uses admission instructors to handle admission operations with domain-specific tracking.",
      "searchPlaceholder": "Search admission instructors by code, name, category, owner, or status...",
      "emptyState": "No admission instructors have been added yet.",
      "fields": [
        {
          "name": "instructorCode",
          "label": "Admission Instructor Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Admission Instructor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Admission Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Admission Instructor Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "employeeNo",
          "label": "Admission Employee Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "subject",
          "label": "Admission Subject",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Admission Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "instructorCode",
          "label": "Admission Instructor Code"
        },
        {
          "key": "name",
          "label": "Admission Instructor Name"
        },
        {
          "key": "category",
          "label": "Admission Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Admission Instructor Status"
        },
        {
          "key": "employeeNo",
          "label": "Admission Employee Number"
        },
        {
          "key": "subject",
          "label": "Admission Subject"
        },
        {
          "key": "department",
          "label": "Admission Department"
        }
      ]
    },
    "AdmissionCourseBatch": {
      "entityName": "AdmissionCourseBatch",
      "title": "Admission Course Batches",
      "route": "/admission-course-batches",
      "createAction": "Manage Admission CourseBatch",
      "intro": "Admission Management uses admission course batches to handle admission operations with domain-specific tracking.",
      "searchPlaceholder": "Search admission course batches by code, name, category, owner, or status...",
      "emptyState": "No admission course batches have been added yet.",
      "fields": [
        {
          "name": "courseBatchCode",
          "label": "Admission CourseBatch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Admission CourseBatch Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Admission Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Admission CourseBatch Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "batchCode",
          "label": "Admission Batch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "courseName",
          "label": "Admission Course Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "schedule",
          "label": "Admission Schedule",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "courseBatchCode",
          "label": "Admission CourseBatch Code"
        },
        {
          "key": "name",
          "label": "Admission CourseBatch Name"
        },
        {
          "key": "category",
          "label": "Admission Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Admission CourseBatch Status"
        },
        {
          "key": "batchCode",
          "label": "Admission Batch Code"
        },
        {
          "key": "courseName",
          "label": "Admission Course Name"
        },
        {
          "key": "schedule",
          "label": "Admission Schedule"
        }
      ]
    },
    "AdmissionAssessment": {
      "entityName": "AdmissionAssessment",
      "title": "Admission Assessments",
      "route": "/admission-assessments",
      "createAction": "Manage Admission Assessment",
      "intro": "Admission Management uses admission assessments to handle admission operations with domain-specific tracking.",
      "searchPlaceholder": "Search admission assessments by code, name, category, owner, or status...",
      "emptyState": "No admission assessments have been added yet.",
      "fields": [
        {
          "name": "assessmentCode",
          "label": "Admission Assessment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Admission Assessment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Admission Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Admission Assessment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "assessmentNo",
          "label": "Admission Assessment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "assessmentType",
          "label": "Admission Assessment Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "marks",
          "label": "Admission Marks",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "assessmentCode",
          "label": "Admission Assessment Code"
        },
        {
          "key": "name",
          "label": "Admission Assessment Name"
        },
        {
          "key": "category",
          "label": "Admission Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Admission Assessment Status"
        },
        {
          "key": "assessmentNo",
          "label": "Admission Assessment Number"
        },
        {
          "key": "assessmentType",
          "label": "Admission Assessment Type"
        },
        {
          "key": "marks",
          "label": "Admission Marks"
        }
      ]
    },
    "AdmissionFeeLedger": {
      "entityName": "AdmissionFeeLedger",
      "title": "Admission Fee Ledgers",
      "route": "/admission-fee-ledgers",
      "createAction": "Manage Admission FeeLedger",
      "intro": "Admission Management uses admission fee ledgers to handle admission operations with domain-specific tracking.",
      "searchPlaceholder": "Search admission fee ledgers by code, name, category, owner, or status...",
      "emptyState": "No admission fee ledgers have been added yet.",
      "fields": [
        {
          "name": "feeLedgerCode",
          "label": "Admission FeeLedger Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Admission FeeLedger Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Admission Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Admission FeeLedger Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "receiptNo",
          "label": "Admission Receipt Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Admission Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Admission Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "feeLedgerCode",
          "label": "Admission FeeLedger Code"
        },
        {
          "key": "name",
          "label": "Admission FeeLedger Name"
        },
        {
          "key": "category",
          "label": "Admission Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Admission FeeLedger Status"
        },
        {
          "key": "receiptNo",
          "label": "Admission Receipt Number"
        },
        {
          "key": "amount",
          "label": "Admission Amount"
        },
        {
          "key": "paymentStatus",
          "label": "Admission Payment Status"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready admission management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage admission learners for Admission Management, Track admission instructors and operational ownership, Run enroll learner workflow, Generate admission reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Admission Management domain modelling, Education Management CRUD and dashboard design, Admission workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Admission Management needs a focused system for admission learners, admission instructors, admission course batches, admission assessments, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Admission Management domain modelling",
      "Education Management CRUD and dashboard design",
      "Admission workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
