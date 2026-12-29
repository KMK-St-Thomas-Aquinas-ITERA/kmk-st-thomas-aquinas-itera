import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const rootDir = process.cwd();
const backupDir = path.join(rootDir, ".static-build-backup");

const serverOnlyTargets = [
  {
    src: path.join(rootDir, "src", "app", "api"),
    dst: path.join(backupDir, "api"),
  },
  {
    src: path.join(rootDir, "src", "app", "opengraph-image.js"),
    dst: path.join(backupDir, "opengraph-image.js"),
  },
];

function moveIfExists(from, to) {
  if (!fs.existsSync(from)) return false;
  fs.mkdirSync(path.dirname(to), { recursive: true });
  try {
    fs.renameSync(from, to);
  } catch (err) {
    if (err && (err.code === "EPERM" || err.code === "EBUSY" || err.code === "EXDEV")) {
      fs.cpSync(from, to, { recursive: true });
      fs.rmSync(from, { recursive: true, force: true });
    } else {
      throw err;
    }
  }
  return true;
}

const moved = [];

try {
  if (fs.existsSync(backupDir)) {
    throw new Error(
      `Backup directory already exists (${backupDir}). Resolve it before running build:static.`
    );
  }

  for (const target of serverOnlyTargets) {
    if (moveIfExists(target.src, target.dst)) {
      moved.push(target);
      console.log(`[build:static] Temporarily excluded: ${path.relative(rootDir, target.src)}`);
    }
  }

  console.log("[build:static] Running next build with BUILD_TARGET=static ...");
  const isWindows = process.platform === "win32";
  const result = spawnSync(
    isWindows ? "npx.cmd next build" : "npx",
    isWindows ? [] : ["next", "build"],
    {
      stdio: "inherit",
      env: {
        ...process.env,
        BUILD_TARGET: "static",
        NEXT_PUBLIC_STATIC_EXPORT: "true",
      },
      shell: isWindows,
    }
  );

  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
  } else {
    console.log("[build:static] Static export completed successfully in ./out");
  }
} finally {
  for (const target of moved.reverse()) {
    moveIfExists(target.dst, target.src);
    console.log(`[build:static] Restored: ${path.relative(rootDir, target.src)}`);
  }

  if (fs.existsSync(backupDir) && fs.readdirSync(backupDir).length === 0) {
    fs.rmdirSync(backupDir);
  }
}
