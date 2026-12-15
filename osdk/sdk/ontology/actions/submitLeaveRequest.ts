import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitLeaveRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalStatus: {
      displayName: 'ApprovalStatus';
      multiplicity: false;
      nullable: true;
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
    endDate: {
      displayName: 'EndDate';
      multiplicity: false;
      nullable: false;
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
    leaveType: {
      displayName: 'LeaveType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestDate: {
      displayName: 'RequestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    startDate: {
      displayName: 'StartDate';
      multiplicity: false;
      nullable: false;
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
   * Intakes a leave request from an enlisted member and routes it through the governor decision pipeline.
   */
  export interface Params {
    readonly approvalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly leaveType?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly startDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Intakes a leave request from an enlisted member and routes it through the governor decision pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitLeaveRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitLeaveRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Intakes a leave request from an enlisted member and routes it through the governor decision pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [approvalStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [leaveType]
 * @param {ActionParam.PrimitiveType<"timestamp">} requestDate
 * @param {ActionParam.PrimitiveType<"timestamp">} startDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitLeaveRequest extends ActionDefinition<submitLeaveRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitLeaveRequest';
    description: 'Intakes a leave request from an enlisted member and routes it through the governor decision pipeline.';
    displayName: 'Submit Leave Request';
    modifiedEntities: {
      LeaveRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitLeaveRequest.ParamsDefinition;
    rid: 'ri.action.submit-leave-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-leave-request';

    signatures: submitLeaveRequest.Signatures;
  };
  apiName: 'submitLeaveRequest';
  type: 'action';
  unsanitizedApiName: 'submit-leave-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitLeaveRequest: submitLeaveRequest = {
  apiName: 'submitLeaveRequest',
  type: 'action',
  unsanitizedApiName: 'submit-leave-request',
  osdkMetadata: $osdkMetadata,
};
