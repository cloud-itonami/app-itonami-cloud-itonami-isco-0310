import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TrainingSchedule } from './TrainingSchedule.js';
import type { ReadinessReport } from './ReadinessReport.js';
import type { CorrespondenceRecord } from './CorrespondenceRecord.js';
import type { LeaveRequest } from './LeaveRequest.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EnlistedMember {
  export type PropertyKeys =
    | 'activeDuty'
    | 'createdAt'
    | 'egressPermitted'
    | 'enlistmentDate'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'rankCode'
    | 'serviceNumber'
    | 'unitDesignation'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly correspondenceRecords: CorrespondenceRecord.ObjectSet;
    readonly leaveRequests: LeaveRequest.ObjectSet;
    readonly readinessReports: ReadinessReport.ObjectSet;
    readonly trainingEnrollments: TrainingSchedule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveDuty'
     */
    readonly activeDuty: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnlistmentDate'
     */
    readonly enlistmentDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RankCode'
     */
    readonly rankCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceNumber'
     */
    readonly serviceNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitDesignation'
     */
    readonly unitDesignation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EnlistedMember, EnlistedMember.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EnlistedMember.Props = keyof EnlistedMember.Props,
  > = $Osdk.Instance<EnlistedMember, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EnlistedMember.Props = keyof EnlistedMember.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EnlistedMember extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EnlistedMember';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EnlistedMember.ObjectSet;
    props: EnlistedMember.Props;
    linksType: EnlistedMember.Links;
    strictProps: EnlistedMember.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EnlistedMember';
    description: 'An enlisted service member whose administrative records are managed by this ontology.';
    displayName: 'Enlisted Member';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      correspondenceRecords: $ObjectMetadata.Link<CorrespondenceRecord, true>;
      leaveRequests: $ObjectMetadata.Link<LeaveRequest, true>;
      readinessReports: $ObjectMetadata.Link<ReadinessReport, true>;
      trainingEnrollments: $ObjectMetadata.Link<TrainingSchedule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveDuty'
       */
      activeDuty: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnlistmentDate'
       */
      enlistmentDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RankCode'
       */
      rankCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceNumber'
       */
      serviceNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitDesignation'
       */
      unitDesignation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EnlistedMember';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EnlistedMember = {
  type: 'object',
  apiName: 'EnlistedMember',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EnlistedMember',
  },
} satisfies EnlistedMember & { internalDoNotUseMetadata: { rid: string } } as EnlistedMember;
