import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace charterGovernanceBody {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyName: {
      displayName: 'BodyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    charteredDate: {
      displayName: 'CharteredDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    quorumThreshold: {
      displayName: 'QuorumThreshold';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Chartered a new governance body within Airlines for America (A4A), setting its name, member count, and quorum threshold.
   */
  export interface Params {
    readonly bodyName: ActionParam.PrimitiveType<'string'>;

    readonly charteredDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly quorumThreshold?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Chartered a new governance body within Airlines for America (A4A), setting its name, member count, and quorum threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: charterGovernanceBody.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<charterGovernanceBody.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Chartered a new governance body within Airlines for America (A4A), setting its name, member count, and quorum threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyName
 * @param {ActionParam.PrimitiveType<"timestamp">} charteredDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"integer">} [quorumThreshold]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface charterGovernanceBody extends ActionDefinition<charterGovernanceBody.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'charterGovernanceBody';
    description: 'Chartered a new governance body within Airlines for America (A4A), setting its name, member count, and quorum threshold.';
    displayName: 'Charter Governance Body';
    modifiedEntities: {
      AssociationGovernanceBody: {
        created: true;
        modified: false;
      };
    };
    parameters: charterGovernanceBody.ParamsDefinition;
    rid: 'ri.action.charter-governance-body';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'charter-governance-body';

    signatures: charterGovernanceBody.Signatures;
  };
  apiName: 'charterGovernanceBody';
  type: 'action';
  unsanitizedApiName: 'charter-governance-body';
  osdkMetadata: typeof $osdkMetadata;
}

export const charterGovernanceBody: charterGovernanceBody = {
  apiName: 'charterGovernanceBody',
  type: 'action',
  unsanitizedApiName: 'charter-governance-body',
  osdkMetadata: $osdkMetadata,
};
