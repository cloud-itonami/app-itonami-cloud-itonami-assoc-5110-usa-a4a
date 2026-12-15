import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace crossReferenceRegulatoryStandard {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crossReferenceCount: {
      displayName: 'CrossReferenceCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    standardCode: {
      displayName: 'StandardCode';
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
   * Links an external regulatory standard (FAA, DOT, ICAO) to an A4A industry rule, incrementing the cross-reference count.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crossReferenceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly standardCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Links an external regulatory standard (FAA, DOT, ICAO) to an A4A industry rule, incrementing the cross-reference count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: crossReferenceRegulatoryStandard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<crossReferenceRegulatoryStandard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Links an external regulatory standard (FAA, DOT, ICAO) to an A4A industry rule, incrementing the cross-reference count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [crossReferenceCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} standardCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface crossReferenceRegulatoryStandard extends ActionDefinition<crossReferenceRegulatoryStandard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'crossReferenceRegulatoryStandard';
    description: 'Links an external regulatory standard (FAA, DOT, ICAO) to an A4A industry rule, incrementing the cross-reference count.';
    displayName: 'Cross-Reference Regulatory Standard';
    modifiedEntities: {
      RegulatoryStandard: {
        created: true;
        modified: false;
      };
    };
    parameters: crossReferenceRegulatoryStandard.ParamsDefinition;
    rid: 'ri.action.cross-reference-regulatory-standard';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'cross-reference-regulatory-standard';

    signatures: crossReferenceRegulatoryStandard.Signatures;
  };
  apiName: 'crossReferenceRegulatoryStandard';
  type: 'action';
  unsanitizedApiName: 'cross-reference-regulatory-standard';
  osdkMetadata: typeof $osdkMetadata;
}

export const crossReferenceRegulatoryStandard: crossReferenceRegulatoryStandard = {
  apiName: 'crossReferenceRegulatoryStandard',
  type: 'action',
  unsanitizedApiName: 'cross-reference-regulatory-standard',
  osdkMetadata: $osdkMetadata,
};
