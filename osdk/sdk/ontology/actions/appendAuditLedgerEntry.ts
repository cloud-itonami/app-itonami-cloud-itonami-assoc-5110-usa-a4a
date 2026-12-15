import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendAuditLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chainIndex: {
      displayName: 'ChainIndex';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventCategory: {
      displayName: 'EventCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ledgerHash: {
      displayName: 'LedgerHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceAuthority: {
      displayName: 'SourceAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Appends a new immutable entry to the audit ledger, computing the chain index and ledger hash for tamper-evident recording.
   */
  export interface Params {
    readonly chainIndex?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventCategory: ActionParam.PrimitiveType<'string'>;

    readonly eventTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ledgerHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceAuthority: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new immutable entry to the audit ledger, computing the chain index and ledger hash for tamper-evident recording.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendAuditLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendAuditLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new immutable entry to the audit ledger, computing the chain index and ledger hash for tamper-evident recording.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [chainIndex]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} eventCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} eventTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ledgerHash]
 * @param {ActionParam.PrimitiveType<"string">} sourceAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendAuditLedgerEntry extends ActionDefinition<appendAuditLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendAuditLedgerEntry';
    description: 'Appends a new immutable entry to the audit ledger, computing the chain index and ledger hash for tamper-evident recording.';
    displayName: 'Append Audit Ledger Entry';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendAuditLedgerEntry.ParamsDefinition;
    rid: 'ri.action.append-audit-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-audit-ledger-entry';

    signatures: appendAuditLedgerEntry.Signatures;
  };
  apiName: 'appendAuditLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'append-audit-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendAuditLedgerEntry: appendAuditLedgerEntry = {
  apiName: 'appendAuditLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'append-audit-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
