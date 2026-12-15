export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-lka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketentrycompliancelka" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Lka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sri Lanka Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for independent public-sector market-entry and procurement compliance governance in Sri Lanka (ISO 3166 LKA), covering operator registration, filing lifecycle, governor approval, and audit le" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/market-entry-compliance-lka-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "FilingRecord": "filingId",
  "GovernorDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId",
  "JurisdictionAssessment": "assessmentId",
  "EngagementSummary": "summaryId"
} as const;
export const ACTION_BINDINGS = {
  "submit-filing": {
    "objectType": "FilingRecord",
    "primaryKey": "filingId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "hold-filing": {
    "objectType": "FilingRecord",
    "primaryKey": "filingId"
  },
  "generate-engagement-summary": {
    "objectType": "EngagementSummary",
    "primaryKey": "summaryId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "perform-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "assessmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
