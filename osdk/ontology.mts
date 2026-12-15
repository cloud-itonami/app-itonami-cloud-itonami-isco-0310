import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-0310 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEnlistedMember = defineObject({
  apiName: "EnlistedMember",
  displayName: "Enlisted Member",
  pluralDisplayName: "Enlisted Members",
  description: "An enlisted service member whose administrative records are managed by this ontology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceNumber: str(),
    rankCode: str(),
    unitDesignation: str(),
    enlistmentDate: ts(),
    activeDuty: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrainingSchedule = defineObject({
  apiName: "TrainingSchedule",
  displayName: "Training Schedule",
  pluralDisplayName: "Training Schedules",
  description: "A scheduled training event or course enrollment managed for enlisted personnel coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    courseCode: str(),
    courseName: str(),
    startDatetime: ts(),
    endDatetime: ts(),
    enrollmentCount: int(),
    capacityLimit: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReadinessReport = defineObject({
  apiName: "ReadinessReport",
  displayName: "Readiness Report",
  pluralDisplayName: "Readiness Reports",
  description: "An administrative readiness status log entry for an enlisted member or unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportDate: ts(),
    readinessScore: dbl(),
    statusCategory: str(),
    missingItemsCount: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorrespondenceRecord = defineObject({
  apiName: "CorrespondenceRecord",
  displayName: "Correspondence Record",
  pluralDisplayName: "Correspondence Records",
  description: "An administrative correspondence document drafted and filed by the coordination system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentType: str(),
    subjectLine: str(),
    draftedAt: ts(),
    filedAt: ts(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeaveRequest = defineObject({
  apiName: "LeaveRequest",
  displayName: "Leave Request",
  pluralDisplayName: "Leave Requests",
  description: "An intake record for an enlisted member's leave request subject to governor approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestDate: ts(),
    startDate: ts(),
    endDate: ts(),
    leaveType: str(),
    approvalStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the audit ledger capturing every governed action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    decisionOutcome: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberTrainingEnrollment = defineLink({
  apiName: "memberTrainingEnrollment",
  one: {
    object: objEnlistedMember,
    metadata: {
      apiName: "trainingEnrollments",
      displayName: "trainingEnrollments",
      pluralDisplayName: "trainingEnrollments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrainingSchedule,
    metadata: {
      apiName: "enrolledMember",
      displayName: "enrolledMember",
      pluralDisplayName: "enrolledMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberReadinessReport = defineLink({
  apiName: "memberReadinessReport",
  one: {
    object: objEnlistedMember,
    metadata: {
      apiName: "readinessReports",
      displayName: "readinessReports",
      pluralDisplayName: "readinessReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReadinessReport,
    metadata: {
      apiName: "reportedMember",
      displayName: "reportedMember",
      pluralDisplayName: "reportedMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberCorrespondence = defineLink({
  apiName: "memberCorrespondence",
  one: {
    object: objEnlistedMember,
    metadata: {
      apiName: "correspondenceRecords",
      displayName: "correspondenceRecords",
      pluralDisplayName: "correspondenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorrespondenceRecord,
    metadata: {
      apiName: "relatedMember",
      displayName: "relatedMember",
      pluralDisplayName: "relatedMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberLeaveRequest = defineLink({
  apiName: "memberLeaveRequest",
  one: {
    object: objEnlistedMember,
    metadata: {
      apiName: "leaveRequests",
      displayName: "leaveRequests",
      pluralDisplayName: "leaveRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeaveRequest,
    metadata: {
      apiName: "requestingMember",
      displayName: "requestingMember",
      pluralDisplayName: "requestingMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActionAuditTrail = defineLink({
  apiName: "actionAuditTrail",
  one: {
    object: objCorrespondenceRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedRecord",
      displayName: "auditedRecord",
      pluralDisplayName: "auditedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterEnlistedMember = defineCreateObjectAction({
  objectType: objEnlistedMember,
  apiName: "register-enlisted-member",
  displayName: "Register Enlisted Member",
  description: "Registers a new enlisted member into the administrative support system with identity verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceNumber: reqStr(),
    rankCode: reqStr(),
    unitDesignation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollTrainingCourse = defineCreateObjectAction({
  objectType: objTrainingSchedule,
  apiName: "enroll-training-course",
  displayName: "Enroll in Training Course",
  description: "Enrolls an enlisted member into a training schedule subject to capacity and governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    courseCode: reqStr(),
    courseName: reqStr(),
    startDatetime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileReadinessReport = defineCreateObjectAction({
  objectType: objReadinessReport,
  apiName: "file-readiness-report",
  displayName: "File Readiness Report",
  description: "Creates or updates an administrative readiness report for an enlisted member.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportDate: reqTs(),
    readinessScore: reqDbl(),
    statusCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftCorrespondence = defineCreateObjectAction({
  objectType: objCorrespondenceRecord,
  apiName: "draft-correspondence",
  displayName: "Draft Correspondence",
  description: "Drafts administrative correspondence for governor review before filing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentType: reqStr(),
    subjectLine: reqStr(),
    draftedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitLeaveRequest = defineCreateObjectAction({
  objectType: objLeaveRequest,
  apiName: "submit-leave-request",
  displayName: "Submit Leave Request",
  description: "Intakes a leave request from an enlisted member and routes it through the governor decision pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestDate: reqTs(),
    startDate: reqTs(),
    endDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger recording a governed action outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
