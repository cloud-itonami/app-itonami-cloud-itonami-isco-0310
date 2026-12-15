export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-0310" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-031-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.enlistedadminsupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco0310" as const;
export const ONTOLOGY_DISPLAY_NAME = "Enlisted Administrative Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 0310 enlisted personnel administrative operations covering training, readiness, correspondence, and leave management with append-only audit ledger." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/enlisted-admin-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EnlistedMember": "entityId",
  "TrainingSchedule": "entityId",
  "ReadinessReport": "entityId",
  "CorrespondenceRecord": "entityId",
  "LeaveRequest": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-enlisted-member": {
    "objectType": "EnlistedMember",
    "primaryKey": "entityId"
  },
  "enroll-training-course": {
    "objectType": "TrainingSchedule",
    "primaryKey": "entityId"
  },
  "file-readiness-report": {
    "objectType": "ReadinessReport",
    "primaryKey": "entityId"
  },
  "draft-correspondence": {
    "objectType": "CorrespondenceRecord",
    "primaryKey": "entityId"
  },
  "submit-leave-request": {
    "objectType": "LeaveRequest",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
