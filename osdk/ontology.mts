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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-lka under ADR-2608130100 and ADR-0093.",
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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Market-Entry Operator",
  pluralDisplayName: "Market-Entry Operators",
  description: "An incorporated business entity (cofog, ISCO, UNSPSC, or ISIC fork) seeking Sri Lankan public-procurement registration or foreign direct investment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    iso3166Code: str(),
    registrationType: str(),
    incorporatedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingRecord = defineObject({
  apiName: "FilingRecord",
  displayName: "Regulatory Filing",
  pluralDisplayName: "Regulatory Filings",
  description: "A single regulatory filing (procurement registration, tax registration, or foreign-investment application) submitted to a Sri Lankan government authority.",
  primaryKeyPropertyApiName: "filingId",
  titlePropertyApiName: "filingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filingId: str(),
    filingType: str(),
    status: str(),
    submittedAt: ts(),
    requiresApproval: bool(),
    draftedAt: ts(),
    entityId: str(),
    summaryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Compliance Governor Decision",
  pluralDisplayName: "Compliance Governor Decisions",
  description: "A decision record produced by the Market-Entry Compliance Governor for a specific filing, including approval, rejection, or hold rationale.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    outcome: str(),
    rationale: str(),
    decidedAt: ts(),
    riskScore: dbl(),
    isAutomated: bool(),
    filingId: str(),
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
  description: "An immutable, append-only record in the audit ledger capturing state transitions, decisions, and commits for traceability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    occurredAt: ts(),
    actorId: str(),
    payloadHash: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "An assessment of regulatory requirements and eligibility for a specific jurisdiction and filing type within Sri Lanka's public-procurement framework.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    jurisdictionCode: str(),
    regulatoryBody: str(),
    complianceScore: dbl(),
    assessedAt: ts(),
    isEligible: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngagementSummary = defineObject({
  apiName: "EngagementSummary",
  displayName: "Engagement Summary",
  pluralDisplayName: "Engagement Summarys",
  description: "An LLM-generated summary of a market-entry engagement, including recommended filings, timeline, and strategic guidance.",
  primaryKeyPropertyApiName: "summaryId",
  titlePropertyApiName: "summaryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    summaryId: str(),
    generatedAt: ts(),
    recommendedFilings: int(),
    estimatedTimelineDays: int(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasFiling = defineLink({
  apiName: "operatorHasFiling",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "filings",
      displayName: "filings",
      pluralDisplayName: "filings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingRecord,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingHasGovernorDecision = defineLink({
  apiName: "filingHasGovernorDecision",
  one: {
    object: objFilingRecord,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "filing",
      displayName: "filing",
      pluralDisplayName: "filing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "filingId",
});

export const linkGovernorDecisionAppendedToLedger = defineLink({
  apiName: "governorDecisionAppendedToLedger",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkOperatorSubjectToAssessment = defineLink({
  apiName: "operatorSubjectToAssessment",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementCoversFiling = defineLink({
  apiName: "engagementCoversFiling",
  one: {
    object: objEngagementSummary,
    metadata: {
      apiName: "coveredFilings",
      displayName: "coveredFilings",
      pluralDisplayName: "coveredFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingRecord,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "summaryId",
});

export const actionSubmitFiling = defineCreateObjectAction({
  objectType: objFilingRecord,
  apiName: "submit-filing",
  displayName: "Submit Filing",
  description: "Submit a drafted filing to the relevant Sri Lankan government authority, triggering governor assessment.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    filingType: reqStr(),
    status: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Human governor approves a held decision requiring sign-off, allowing the filing to proceed to commit.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    outcome: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldFiling = defineCreateObjectAction({
  objectType: objFilingRecord,
  apiName: "hold-filing",
  displayName: "Hold Filing",
  description: "Place a filing on hold pending additional documentation or governor review, appending to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    filingType: reqStr(),
    status: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateEngagementSummary = defineCreateObjectAction({
  objectType: objEngagementSummary,
  apiName: "generate-engagement-summary",
  displayName: "Generate Engagement Summary",
  description: "Invoke the MarketEntry-LLM to produce a strategic engagement summary for an operator's market-entry plan.",
  status: "active",
  parameterConfiguration: {
    summaryId: reqStr(),
    generatedAt: reqTs(),
    recommendedFilings: reqInt(),
    estimatedTimelineDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Append an immutable entry to the audit ledger capturing a state transition or decision event.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    occurredAt: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "perform-jurisdiction-assessment",
  displayName: "Perform Jurisdiction Assessment",
  description: "Run the jurisdiction assessment superstep to evaluate regulatory requirements and operator eligibility.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    jurisdictionCode: reqStr(),
    regulatoryBody: reqStr(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
