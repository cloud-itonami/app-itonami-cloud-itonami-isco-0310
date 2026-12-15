import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEnlistedMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeDuty: {
      displayName: 'ActiveDuty';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    enlistmentDate: {
      displayName: 'EnlistmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    rankCode: {
      displayName: 'RankCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceNumber: {
      displayName: 'ServiceNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitDesignation: {
      displayName: 'UnitDesignation';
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
   * Registers a new enlisted member into the administrative support system with identity verification.
   */
  export interface Params {
    readonly activeDuty?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enlistmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rankCode: ActionParam.PrimitiveType<'string'>;

    readonly serviceNumber: ActionParam.PrimitiveType<'string'>;

    readonly unitDesignation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new enlisted member into the administrative support system with identity verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerEnlistedMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEnlistedMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new enlisted member into the administrative support system with identity verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeDuty]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enlistmentDate]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} rankCode
 * @param {ActionParam.PrimitiveType<"string">} serviceNumber
 * @param {ActionParam.PrimitiveType<"string">} unitDesignation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerEnlistedMember extends ActionDefinition<registerEnlistedMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEnlistedMember';
    description: 'Registers a new enlisted member into the administrative support system with identity verification.';
    displayName: 'Register Enlisted Member';
    modifiedEntities: {
      EnlistedMember: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEnlistedMember.ParamsDefinition;
    rid: 'ri.action.register-enlisted-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-enlisted-member';

    signatures: registerEnlistedMember.Signatures;
  };
  apiName: 'registerEnlistedMember';
  type: 'action';
  unsanitizedApiName: 'register-enlisted-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEnlistedMember: registerEnlistedMember = {
  apiName: 'registerEnlistedMember',
  type: 'action',
  unsanitizedApiName: 'register-enlisted-member',
  osdkMetadata: $osdkMetadata,
};
