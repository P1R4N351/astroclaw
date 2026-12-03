import { isCronRunSessionKey } from "../sessions/session-key-utils.js";

export function createTranscriptOnlyRunPolicy(prefixes: string | undefined) {
  const sessionPrefixes = (prefixes ?? "")
    .split(",")
    .map((prefix) => prefix.trim().toLowerCase())
    .filter((prefix) => prefix.startsWith("agent:") && prefix.length > "agent:".length);

  return (sessionKey: string | undefined, hasInteractiveChatRun: boolean): boolean => {
    if (hasInteractiveChatRun || !sessionKey) {
      return false;
    }
    return (
      isCronRunSessionKey(sessionKey) ||
      sessionPrefixes.some((prefix) => sessionKey.toLowerCase().startsWith(prefix))
    );
  };
}
