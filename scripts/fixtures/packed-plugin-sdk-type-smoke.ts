import { defineToolPlugin } from "astroclaw/plugin-sdk/tool-plugin";
import "./packed-plugin-sdk-setup-consumer.js";
type PublicPluginSdkModules = [
  typeof import("astroclaw/plugin-sdk/core"),
  typeof import("astroclaw/plugin-sdk/channel-entry-contract"),
  typeof import("astroclaw/plugin-sdk/config-contracts"),
  typeof import("astroclaw/plugin-sdk/plugin-entry"),
  typeof import("astroclaw/plugin-sdk/runtime-env"),
  typeof import("astroclaw/plugin-sdk/tool-plugin"),
];

const resolvedModules = null as unknown as PublicPluginSdkModules;
void resolvedModules;
void defineToolPlugin;
