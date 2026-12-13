import type { GatewayRequestHandlerOptions } from "astroclaw/plugin-sdk/gateway-runtime";
import { expectTypeOf } from "vitest";

expectTypeOf<
  NonNullable<GatewayRequestHandlerOptions["sessionMutationCommitGuard"]>
>().toEqualTypeOf<() => void>();
