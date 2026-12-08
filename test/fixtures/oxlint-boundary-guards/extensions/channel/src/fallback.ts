import { buildChannelInboundEventContext as build } from "astroclaw/plugin-sdk/channel-inbound";
declare const injected: typeof build | undefined;
const builder = injected ?? build;
build({});
void builder;
