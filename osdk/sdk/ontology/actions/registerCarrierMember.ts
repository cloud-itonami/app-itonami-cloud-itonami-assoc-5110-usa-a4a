import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCarrierMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    carrierCode: {
      displayName: 'CarrierCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    legalEntityName: {
      displayName: 'LegalEntityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipTier: {
      displayName: 'MembershipTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Registers a new US air carrier as an association member of Airlines for America (A4A), assigning a carrier code and setting initial membership tier.
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly carrierCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly legalEntityName: ActionParam.PrimitiveType<'string'>;

    readonly membershipTier: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new US air carrier as an association member of Airlines for America (A4A), assigning a carrier code and setting initial membership tier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCarrierMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCarrierMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new US air carrier as an association member of Airlines for America (A4A), assigning a carrier code and setting initial membership tier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"string">} carrierCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} legalEntityName
 * @param {ActionParam.PrimitiveType<"string">} membershipTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCarrierMember extends ActionDefinition<registerCarrierMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCarrierMember';
    description: 'Registers a new US air carrier as an association member of Airlines for America (A4A), assigning a carrier code and setting initial membership tier.';
    displayName: 'Register Carrier Member';
    modifiedEntities: {
      AirCarrierMember: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCarrierMember.ParamsDefinition;
    rid: 'ri.action.register-carrier-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-carrier-member';

    signatures: registerCarrierMember.Signatures;
  };
  apiName: 'registerCarrierMember';
  type: 'action';
  unsanitizedApiName: 'register-carrier-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCarrierMember: registerCarrierMember = {
  apiName: 'registerCarrierMember',
  type: 'action',
  unsanitizedApiName: 'register-carrier-member',
  osdkMetadata: $osdkMetadata,
};
