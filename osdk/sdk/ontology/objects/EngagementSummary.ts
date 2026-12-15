import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FilingRecord } from './FilingRecord.js';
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

export namespace EngagementSummary {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedTimelineDays'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'isFinalized'
    | 'recommendedFilings'
    | 'summaryId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredFilings: FilingRecord.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EstimatedTimelineDays'
     */
    readonly estimatedTimelineDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFinalized'
     */
    readonly isFinalized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecommendedFilings'
     */
    readonly recommendedFilings: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SummaryId'
     */
    readonly summaryId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<EngagementSummary, EngagementSummary.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngagementSummary.Props = keyof EngagementSummary.Props,
  > = $Osdk.Instance<EngagementSummary, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngagementSummary.Props = keyof EngagementSummary.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EngagementSummary extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EngagementSummary';
  primaryKeyApiName: 'summaryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EngagementSummary.ObjectSet;
    props: EngagementSummary.Props;
    linksType: EngagementSummary.Links;
    strictProps: EngagementSummary.StrictProps;
    requiredProps: 'summaryId';
    apiName: 'EngagementSummary';
    description: 'An LLM-generated summary of a market-entry engagement, including recommended filings, timeline, and strategic guidance.';
    displayName: 'Engagement Summary';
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
      coveredFilings: $ObjectMetadata.Link<FilingRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'summaryId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EstimatedTimelineDays'
       */
      estimatedTimelineDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFinalized'
       */
      isFinalized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecommendedFilings'
       */
      recommendedFilings: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SummaryId'
       */
      summaryId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.EngagementSummary';
    status: 'ACTIVE';
    titleProperty: 'summaryId';
    type: 'object';
    visibility: undefined;
  };
}

export const EngagementSummary = {
  type: 'object',
  apiName: 'EngagementSummary',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'summaryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EngagementSummary',
  },
} satisfies EngagementSummary & { internalDoNotUseMetadata: { rid: string } } as EngagementSummary;
