import type { AgentMessage } from "astroclaw/plugin-sdk/agent-harness-runtime";
import {
  createTranscriptModelProjector,
  projectTranscriptForModel,
  type TranscriptModelOptions,
} from "astroclaw/plugin-sdk/agent-harness-session-runtime";

const CODEX_TRANSCRIPT_MODEL: TranscriptModelOptions = { stoppedPartials: "omit" };

/** Transcript rows Codex may show the model, classified by the shared transcript owner. */
export function projectCodexModelHistory(
  messages: readonly AgentMessage[],
  currentTurn?: unknown,
): AgentMessage[] {
  return [...projectTranscriptForModel(messages, currentTurn, CODEX_TRANSCRIPT_MODEL)];
}

export function createCodexModelHistoryProjector(emit: (message: AgentMessage) => void) {
  return createTranscriptModelProjector<AgentMessage>(emit, CODEX_TRANSCRIPT_MODEL);
}
