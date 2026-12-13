import { vi } from "vitest";

const lookupFn = vi.hoisted(() => async (_hostname: string, options?: { all?: boolean }) => {
  const result = { address: "93.184.216.34", family: 4 };
  return options?.all === true ? [result] : result;
});

vi.mock("astroclaw/plugin-sdk/security-runtime", async () => {
  const actual = await vi.importActual<typeof import("astroclaw/plugin-sdk/security-runtime")>(
    "astroclaw/plugin-sdk/security-runtime",
  );
  return {
    ...actual,
    resolvePinnedHostnameWithPolicy: (hostname: string, params: object = {}) =>
      actual.resolvePinnedHostnameWithPolicy(hostname, { ...params, lookupFn: lookupFn as never }),
  };
});
