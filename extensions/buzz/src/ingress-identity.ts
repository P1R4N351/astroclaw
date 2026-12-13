import type { StableChannelIngressIdentityParams } from "astroclaw/plugin-sdk/channel-ingress-runtime";

export const buzzIngressIdentity = {
  key: "buzz-pubkey",
  authentication: "verified",
  entryIdPrefix: "buzz-entry",
} satisfies StableChannelIngressIdentityParams;
