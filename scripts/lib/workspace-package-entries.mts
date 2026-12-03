import fs from "node:fs";
import path from "node:path";

/** Find the source for each runnable workspace package export. */
export function buildPackageDistEntriesFromExports(packageDir: string): Record<string, string> {
  const packageJsonPath = path.join("packages", packageDir, "package.json");
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8")) as {
    exports?: Record<string, unknown>;
  };
  const entries: Record<string, string> = {};
  for (const [exportKey, value] of Object.entries(packageJson.exports ?? {})) {
    const entry =
      exportKey === "." ? "index" : exportKey.startsWith("./") ? exportKey.slice(2) : "";
    if (!entry || entry.includes("..") || entry.includes("*")) {
      continue;
    }
    const importPath =
      typeof value === "object" && value !== null && !Array.isArray(value)
        ? (value as Record<string, unknown>).import
        : value;
    if (typeof importPath !== "string" || importPath.split("/").includes("..")) {
      continue;
    }
    const packagePath = `packages/${packageDir}`;
    let sourcePath: string;
    if (importPath.startsWith("./src/")) {
      sourcePath = `${packagePath}/${importPath.slice(2)}`;
    } else if (importPath.startsWith("./dist/")) {
      sourcePath = importPath
        .replace(/^\.\/dist\//u, `${packagePath}/src/`)
        .replace(/\.[cm]?js$/u, ".ts");
    } else {
      continue;
    }
    if (!fs.existsSync(sourcePath)) {
      throw new Error(
        `Workspace package ${packageDir} export ${exportKey} has no source at ${sourcePath}`,
      );
    }
    entries[entry] = sourcePath;
  }
  return Object.fromEntries(Object.entries(entries).toSorted(([a], [b]) => a.localeCompare(b)));
}
