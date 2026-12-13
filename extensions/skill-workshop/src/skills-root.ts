import path from "node:path";
import type { OpenClawConfig } from "astroclaw/plugin-sdk/config-contracts";
import { resolveSkillsRoot } from "astroclaw/plugin-sdk/skill-authoring-runtime";

export function resolveWorkshopSkillsDir(config: OpenClawConfig, agentId: string): string {
  return resolveSkillsRoot({ config, agentId });
}

export const WORKSHOP_DRAFTS_DIR = ".drafts";

export function resolveWorkshopDraftsDir(config: OpenClawConfig, agentId: string): string {
  return path.join(resolveWorkshopSkillsDir(config, agentId), WORKSHOP_DRAFTS_DIR);
}
