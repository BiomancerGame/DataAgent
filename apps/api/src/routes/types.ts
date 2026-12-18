import type { ApiResult } from "@dataagent/contracts";
import type { LocalDataGateway } from "@dataagent/data-gateway";
import type { FileAssetService } from "@dataagent/files";
import type { LocalKnowledgeService } from "@dataagent/knowledge";
import type { MetadataStore } from "@dataagent/metadata";
import type { RunCancelRegistry } from "../run-cancel-registry.js";

export type ConfigApiContext = {
  dataGateway: LocalDataGateway;
  fileAssetService: FileAssetService;
  knowledgeService: LocalKnowledgeService;
  metadataStore: MetadataStore;
  runCancelRegistry: RunCancelRegistry;
  userId: string;
  workspaceId?: string;
};

export type ConfigApiResponse = {
  body: ApiResult<unknown> | Buffer | Record<string, unknown>;
  headers?: Record<string, string>;
  status: number;
};
