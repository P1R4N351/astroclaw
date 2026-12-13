import type { SessionManager } from "astroclaw/plugin-sdk/agent-sessions";
import { expectTypeOf } from "vitest";

expectTypeOf<SessionManager["persist"]>().toBeFunction();

expectTypeOf<typeof import("astroclaw/plugin-sdk/agent-sessions")>().not.toHaveProperty(
  "prepareSessionToolResult",
);
expectTypeOf<typeof import("astroclaw/plugin-sdk/agent-sessions")>().not.toHaveProperty(
  "setSessionToolResultPreparer",
);
