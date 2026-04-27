# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class AdmissionLearner {
    +learnerCode
    +name
    +category
    +ownerName
    +status
    +rollNo
  }
  class AdmissionInstructor {
    +instructorCode
    +name
    +category
    +ownerName
    +status
    +employeeNo
  }
  class AdmissionCourseBatch {
    +courseBatchCode
    +name
    +category
    +ownerName
    +status
    +batchCode
  }
  class AdmissionAssessment {
    +assessmentCode
    +name
    +category
    +ownerName
    +status
    +assessmentNo
  }
  class AdmissionFeeLedger {
    +feeLedgerCode
    +name
    +category
    +ownerName
    +status
    +receiptNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  AdmissionLearner --> AdmissionInstructor
  AdmissionLearner --> AdmissionCourseBatch
  AdmissionLearner --> AdmissionAssessment
  AdmissionLearner --> AdmissionFeeLedger
  User --> AuditLog
```
