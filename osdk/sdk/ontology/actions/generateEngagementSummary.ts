import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateEngagementSummary {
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
    estimatedTimelineDays: {
      displayName: 'EstimatedTimelineDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recommendedFilings: {
      displayName: 'RecommendedFilings';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    summaryId: {
      displayName: 'SummaryId';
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
   * Invoke the MarketEntry-LLM to produce a strategic engagement summary for an operator's market-entry plan.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedTimelineDays: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recommendedFilings: ActionParam.PrimitiveType<'integer'>;

    readonly summaryId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invoke the MarketEntry-LLM to produce a strategic engagement summary for an operator's market-entry plan.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateEngagementSummary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateEngagementSummary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invoke the MarketEntry-LLM to produce a strategic engagement summary for an operator's market-entry plan.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} estimatedTimelineDays
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"integer">} recommendedFilings
 * @param {ActionParam.PrimitiveType<"string">} summaryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateEngagementSummary extends ActionDefinition<generateEngagementSummary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateEngagementSummary';
    description: "Invoke the MarketEntry-LLM to produce a strategic engagement summary for an operator's market-entry plan.";
    displayName: 'Generate Engagement Summary';
    modifiedEntities: {
      EngagementSummary: {
        created: true;
        modified: false;
      };
    };
    parameters: generateEngagementSummary.ParamsDefinition;
    rid: 'ri.action.generate-engagement-summary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-engagement-summary';

    signatures: generateEngagementSummary.Signatures;
  };
  apiName: 'generateEngagementSummary';
  type: 'action';
  unsanitizedApiName: 'generate-engagement-summary';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateEngagementSummary: generateEngagementSummary = {
  apiName: 'generateEngagementSummary',
  type: 'action',
  unsanitizedApiName: 'generate-engagement-summary',
  osdkMetadata: $osdkMetadata,
};
