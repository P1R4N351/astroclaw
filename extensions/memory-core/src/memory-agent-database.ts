import { resolveOpenClawAgentSqlitePath } from "astroclaw/plugin-sdk/sqlite-runtime";
import { resolveStateDir } from "astroclaw/plugin-sdk/state-paths";

export function captureMemoryAgentDatabaseOptions(
  agentId: string,
  source: NodeJS.ProcessEnv = process.env,
) {
  const env = { ...source, OPENCLAW_STATE_DIR: resolveStateDir(source) };
  return { agentId, env, path: resolveOpenClawAgentSqlitePath({ agentId, env }) };
}

export function captureMemoryAgentReadTarget(
  options: Parameters<typeof resolveOpenClawAgentSqlitePath>[0],
) {
  return {
    agentId: options.agentId,
    databasePath: resolveOpenClawAgentSqlitePath(options),
    stateDir: resolveStateDir(options.env),
  };
}
