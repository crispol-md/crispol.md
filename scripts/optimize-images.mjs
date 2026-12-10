import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const MEDIA_ROOT = path.join(ROOT, "public", "media");

function collectJpgs(dir, filterFn = () => true) {
  const results = [];
  if (!fs.existsSync(dir)) return results;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectJpgs(full, filterFn));
    } else if (entry.isFile() && /\.(jpe?g)$/i.test(entry.name) && filterFn(full)) {
      results.push(full);
    }
  }
  return results.sort();
}

async function optimizeBatch(label, files, transformFn) {
  let beforeBytes = 0;
  let afterBytes = 0;
  let updatedCount = 0;

  for (const file of files) {
    const origBuf = fs.readFileSync(file);
    beforeBytes += origBuf.length;

    const outBuf = await transformFn(sharp(origBuf).rotate()).toBuffer();
    if (outBuf.length < origBuf.length) {
      const tmpPath = `${file}.tmp-opt`;
      fs.writeFileSync(tmpPath, outBuf);
      fs.renameSync(tmpPath, file);
      afterBytes += outBuf.length;
      updatedCount += 1;
    } else {
      afterBytes += origBuf.length;
    }
  }

  const beforeMb = (beforeBytes / 1048576).toFixed(2);
  const afterMb = (afterBytes / 1048576).toFixed(2);
  const savedPct = beforeBytes > 0 ? Math.round((1 - afterBytes / beforeBytes) * 100) : 0;

  console.log(
    `${label}: ${files.length} files (${updatedCount} shrunk) | ${beforeMb} MB -> ${afterMb} MB (-${savedPct}%)`
  );
  return { beforeBytes, afterBytes, count: files.length, updatedCount };
}

async function main() {
  const renders = collectJpgs(path.join(MEDIA_ROOT, "renders"));
  const reviews = collectJpgs(path.join(MEDIA_ROOT, "reviews"));
  const posters = collectJpgs(path.join(MEDIA_ROOT, "clips"), (p) =>
    path.basename(p).endsWith("-poster.jpg")
  );

  // Explicit guard: map/moldova-chisinau-map.png and avatars/* remain untouched.
  const rStats = await optimizeBatch("renders", renders, (img) =>
    img
      .resize({ width: 1440, withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true, progressive: true })
  );

  const vStats = await optimizeBatch("reviews", reviews, (img) =>
    img
      .resize({ width: 1000, height: 1000, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 78, mozjpeg: true, progressive: true })
  );

  const pStats = await optimizeBatch("clips-posters", posters, (img) =>
    img
      .resize({ width: 1280, withoutEnlargement: true })
      .jpeg({ quality: 78, mozjpeg: true, progressive: true })
  );

  const totalBefore = rStats.beforeBytes + vStats.beforeBytes + pStats.beforeBytes;
  const totalAfter = rStats.afterBytes + vStats.afterBytes + pStats.afterBytes;
  const totalSavedMb = ((totalBefore - totalAfter) / 1048576).toFixed(2);
  const totalPct = totalBefore > 0 ? Math.round((1 - totalAfter / totalBefore) * 100) : 0;

  console.log(
    `TOTAL: ${(totalBefore / 1048576).toFixed(2)} MB -> ${(totalAfter / 1048576).toFixed(2)} MB (-${totalSavedMb} MB, -${totalPct}%)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
