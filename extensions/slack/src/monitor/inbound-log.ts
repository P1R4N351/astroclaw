import { createSubsystemLogger } from "astroclaw/plugin-sdk/runtime-env";

export const slackInboundLog = createSubsystemLogger("gateway/channels/slack").child("inbound");
