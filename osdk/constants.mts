export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-5110-usa-a4a" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-51-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.a4apassengerairtransportrules" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc5110UsaA4" as const;
export const ONTOLOGY_DISPLAY_NAME = "A4A Passenger Air Transport Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Airlines for America (A4A) industry-association rule and standard catalog aligned to ISIC 5110 (passenger air transport), governing regulatory transparency and compliance-cost reduction a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/a4a-passenger-air-transport-rules-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AirCarrierMember": "entityId",
  "IndustryRule": "entityId",
  "ComplianceObligation": "entityId",
  "AuditLedgerEntry": "entityId",
  "AssociationGovernanceBody": "entityId",
  "RegulatoryStandard": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-carrier-member": {
    "objectType": "AirCarrierMember",
    "primaryKey": "entityId"
  },
  "publish-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "entityId"
  },
  "record-compliance-verification": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "charter-governance-body": {
    "objectType": "AssociationGovernanceBody",
    "primaryKey": "entityId"
  },
  "cross-reference-regulatory-standard": {
    "objectType": "RegulatoryStandard",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
