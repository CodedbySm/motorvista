import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve(process.cwd(), "out");

function walkAndFlattenNextDirs(currentDir) {
  if (!fs.existsSync(currentDir)) return 0;
  let fixedCount = 0;

  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const fullPath = path.join(currentDir, entry.name);

    if (entry.name.startsWith("__next.")) {
      // Next.js 16 on Windows emits nested __next.<seg>/<subseg>/__PAGE__.txt
      // due to backslashes in path.relative(); flatten to __next.<seg>.<subseg>.__PAGE__.txt
      const files = [];
      const collectTxt = (dir) => {
        for (const child of fs.readdirSync(dir, { withFileTypes: true })) {
          const childFull = path.join(dir, child.name);
          if (child.isDirectory()) {
            collectTxt(childFull);
          } else if (child.name.endsWith(".txt")) {
            files.push(childFull);
          }
        }
      };
      collectTxt(fullPath);

      for (const file of files) {
        const rel = path.relative(fullPath, file);
        const flatSuffix = rel.split(path.sep).join(".");
        const flatDest = path.join(currentDir, `${entry.name}.${flatSuffix}`);
        fs.copyFileSync(file, flatDest);
        fixedCount += 1;
      }

      fs.rmSync(fullPath, { recursive: true, force: true });
    } else {
      fixedCount += walkAndFlattenNextDirs(fullPath);
    }
  }

  return fixedCount;
}

const count = walkAndFlattenNextDirs(outDir);
console.log(`[fix-win-rsc-export] Flattened ${count} RSC segment files in out/`);
