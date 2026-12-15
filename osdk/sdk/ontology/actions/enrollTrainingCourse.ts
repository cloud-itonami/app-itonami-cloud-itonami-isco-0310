import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrollTrainingCourse {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityLimit: {
      displayName: 'CapacityLimit';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    courseCode: {
      displayName: 'CourseCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    courseName: {
      displayName: 'CourseName';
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
    endDatetime: {
      displayName: 'EndDatetime';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    enrollmentCount: {
      displayName: 'EnrollmentCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    startDatetime: {
      displayName: 'StartDatetime';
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
   * Enrolls an enlisted member into a training schedule subject to capacity and governor approval.
   */
  export interface Params {
    readonly capacityLimit?: ActionParam.PrimitiveType<'integer'> | null;

    readonly courseCode: ActionParam.PrimitiveType<'string'>;

    readonly courseName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endDatetime?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly enrollmentCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly startDatetime: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enrolls an enlisted member into a training schedule subject to capacity and governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrollTrainingCourse.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrollTrainingCourse.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enrolls an enlisted member into a training schedule subject to capacity and governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [capacityLimit]
 * @param {ActionParam.PrimitiveType<"string">} courseCode
 * @param {ActionParam.PrimitiveType<"string">} courseName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [endDatetime]
 * @param {ActionParam.PrimitiveType<"integer">} [enrollmentCount]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} startDatetime
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollTrainingCourse extends ActionDefinition<enrollTrainingCourse.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollTrainingCourse';
    description: 'Enrolls an enlisted member into a training schedule subject to capacity and governor approval.';
    displayName: 'Enroll in Training Course';
    modifiedEntities: {
      TrainingSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: enrollTrainingCourse.ParamsDefinition;
    rid: 'ri.action.enroll-training-course';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enroll-training-course';

    signatures: enrollTrainingCourse.Signatures;
  };
  apiName: 'enrollTrainingCourse';
  type: 'action';
  unsanitizedApiName: 'enroll-training-course';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrollTrainingCourse: enrollTrainingCourse = {
  apiName: 'enrollTrainingCourse',
  type: 'action',
  unsanitizedApiName: 'enroll-training-course',
  osdkMetadata: $osdkMetadata,
};
