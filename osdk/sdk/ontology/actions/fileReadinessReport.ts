import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileReadinessReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    missingItemsCount: {
      displayName: 'MissingItemsCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    readinessScore: {
      displayName: 'ReadinessScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reportDate: {
      displayName: 'ReportDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    statusCategory: {
      displayName: 'StatusCategory';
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
   * Creates or updates an administrative readiness report for an enlisted member.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly missingItemsCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly readinessScore: ActionParam.PrimitiveType<'double'>;

    readonly reportDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly statusCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates an administrative readiness report for an enlisted member.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileReadinessReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileReadinessReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates an administrative readiness report for an enlisted member.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"integer">} [missingItemsCount]
 * @param {ActionParam.PrimitiveType<"double">} readinessScore
 * @param {ActionParam.PrimitiveType<"timestamp">} reportDate
 * @param {ActionParam.PrimitiveType<"string">} statusCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileReadinessReport extends ActionDefinition<fileReadinessReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileReadinessReport';
    description: 'Creates or updates an administrative readiness report for an enlisted member.';
    displayName: 'File Readiness Report';
    modifiedEntities: {
      ReadinessReport: {
        created: true;
        modified: false;
      };
    };
    parameters: fileReadinessReport.ParamsDefinition;
    rid: 'ri.action.file-readiness-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-readiness-report';

    signatures: fileReadinessReport.Signatures;
  };
  apiName: 'fileReadinessReport';
  type: 'action';
  unsanitizedApiName: 'file-readiness-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileReadinessReport: fileReadinessReport = {
  apiName: 'fileReadinessReport',
  type: 'action',
  unsanitizedApiName: 'file-readiness-report',
  osdkMetadata: $osdkMetadata,
};
