import { createDeferred } from "astroclaw/plugin-sdk/concurrency-runtime";
import { resolveGlobalMap } from "astroclaw/plugin-sdk/global-singleton";
import { enqueueKeyedTask } from "astroclaw/plugin-sdk/keyed-async-queue";
import { resolveUserPath } from "astroclaw/plugin-sdk/memory-core-host-engine-fs";
import { racePromiseWithAbortSignal } from "astroclaw/plugin-sdk/time-runtime";

export type MemoryReindexLockHandle = { release: () => Promise<void> };

const builds = resolveGlobalMap<string, Promise<void>>(
  Symbol.for("openclaw.memoryCore.reindexBuilds"),
);
const REINDEX_LOCK_WAIT_TIMEOUT_MS = 2_000;
function createMemoryReindexBusyError(lockPath: string): Error & { code: string } {
  return Object.assign(
    new Error(`Memory reindex lock is held at ${lockPath}; another reindex is active.`),
    { code: "SQLITE_BUSY" },
  );
}

export async function waitForMemoryReindexLock(
  dbPath: string,
  options: { waitForActive?: boolean } = {},
): Promise<MemoryReindexLockHandle> {
  const lockPath = `${dbPath}.reindex-lock.sqlite`;
  const entered = createDeferred();
  const released = createDeferred();
  const completed = enqueueKeyedTask({
    tails: builds,
    key: resolveUserPath(dbPath),
    task: async () => {
      entered.resolve();
      await released.promise;
    },
  });
  const timeout = options.waitForActive
    ? undefined
    : AbortSignal.timeout(REINDEX_LOCK_WAIT_TIMEOUT_MS);
  try {
    if (timeout) {
      await racePromiseWithAbortSignal(entered.promise, timeout);
    } else {
      await entered.promise;
    }
    return {
      release: async () => {
        released.resolve();
        await completed;
      },
    };
  } catch (error) {
    released.resolve();
    if (timeout?.aborted) {
      throw createMemoryReindexBusyError(lockPath);
    }
    throw error;
  }
}
