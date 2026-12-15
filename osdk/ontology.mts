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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-5110-usa-a4a under ADR-2608130100 and ADR-0093.",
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

export const objAirCarrierMember = defineObject({
  apiName: "AirCarrierMember",
  displayName: "Air Carrier Member",
  pluralDisplayName: "Air Carrier Members",
  description: "A US air carrier that holds membership in Airlines for America (A4A) and is subject to the association's industry rules and standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carrierCode: str(),
    legalEntityName: str(),
    membershipTier: str(),
    registrationDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Rule",
  pluralDisplayName: "Industry Rules",
  description: "A rule or standard published by Airlines for America (A4A) governing passenger air transport operations under ISIC 5110.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific obligation binding an air carrier member to comply with one or more industry rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    description: str(),
    dueDate: ts(),
    complianceScore: dbl(),
    isFulfilled: bool(),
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
  description: "An immutable, append-only entry in the audit ledger recording compliance facts, rule changes, or association governance events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    eventCategory: str(),
    sourceAuthority: str(),
    ledgerHash: str(),
    chainIndex: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationGovernanceBody = defineObject({
  apiName: "AssociationGovernanceBody",
  displayName: "Association Governance Body",
  pluralDisplayName: "Association Governance Bodys",
  description: "A governing committee or board within Airlines for America (A4A) responsible for issuing, amending, or retiring industry rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bodyName: str(),
    charteredDate: ts(),
    memberCount: int(),
    quorumThreshold: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryStandard = defineObject({
  apiName: "RegulatoryStandard",
  displayName: "Regulatory Standard",
  pluralDisplayName: "Regulatory Standards",
  description: "An external regulatory standard (e.g., FAA, DOT, ICAO) that intersects with or is referenced by A4A industry rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    standardCode: str(),
    issuingAuthority: str(),
    jurisdiction: str(),
    lastUpdated: ts(),
    crossReferenceCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCarrierSubjectToRule = defineLink({
  apiName: "carrierSubjectToRule",
  one: {
    object: objAirCarrierMember,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "subjectCarriers",
      displayName: "subjectCarriers",
      pluralDisplayName: "subjectCarriers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleGeneratesObligation = defineLink({
  apiName: "ruleGeneratesObligation",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "generatingRule",
      displayName: "generatingRule",
      pluralDisplayName: "generatingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationAuditedBy = defineLink({
  apiName: "obligationAuditedBy",
  one: {
    object: objComplianceObligation,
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
      apiName: "auditedObligation",
      displayName: "auditedObligation",
      pluralDisplayName: "auditedObligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceBodyIssuesRule = defineLink({
  apiName: "governanceBodyIssuesRule",
  one: {
    object: objAssociationGovernanceBody,
    metadata: {
      apiName: "issuedRules",
      displayName: "issuedRules",
      pluralDisplayName: "issuedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "issuingBody",
      displayName: "issuingBody",
      pluralDisplayName: "issuingBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleReferencesStandard = defineLink({
  apiName: "ruleReferencesStandard",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "referencedStandards",
      displayName: "referencedStandards",
      pluralDisplayName: "referencedStandards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryStandard,
    metadata: {
      apiName: "referencingRules",
      displayName: "referencingRules",
      pluralDisplayName: "referencingRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCarrierMember = defineCreateObjectAction({
  objectType: objAirCarrierMember,
  apiName: "register-carrier-member",
  displayName: "Register Carrier Member",
  description: "Registers a new US air carrier as an association member of Airlines for America (A4A), assigning a carrier code and setting initial membership tier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    carrierCode: reqStr(),
    legalEntityName: reqStr(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishIndustryRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "publish-industry-rule",
  displayName: "Publish Industry Rule",
  description: "Publishes a new industry rule or standard under Airlines for America (A4A), assigning a rule code, category, and effective date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceVerification = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "record-compliance-verification",
  displayName: "Record Compliance Verification",
  description: "Records a compliance verification event for an obligation, updating the compliance score and fulfillment status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    description: reqStr(),
    dueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the audit ledger, computing the chain index and ledger hash for tamper-evident recording.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    eventCategory: reqStr(),
    sourceAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCharterGovernanceBody = defineCreateObjectAction({
  objectType: objAssociationGovernanceBody,
  apiName: "charter-governance-body",
  displayName: "Charter Governance Body",
  description: "Chartered a new governance body within Airlines for America (A4A), setting its name, member count, and quorum threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bodyName: reqStr(),
    charteredDate: reqTs(),
    memberCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCrossReferenceRegulatoryStandard = defineCreateObjectAction({
  objectType: objRegulatoryStandard,
  apiName: "cross-reference-regulatory-standard",
  displayName: "Cross-Reference Regulatory Standard",
  description: "Links an external regulatory standard (FAA, DOT, ICAO) to an A4A industry rule, incrementing the cross-reference count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    standardCode: reqStr(),
    issuingAuthority: reqStr(),
    jurisdiction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
