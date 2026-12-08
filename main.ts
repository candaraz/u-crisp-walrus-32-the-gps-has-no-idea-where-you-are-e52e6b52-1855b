import * as fs from "node:fs";

const gpsLine =
  "In 100 feet, turn left onto a road that does not exist. " +
  "I have checked twice. It still does not exist.";

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });

// One spoken GPS instruction: the unit calmly directs the driver
// onto a road it has verified twice does not exist.
const entryPath = `${outDir}/entry.txt`;
fs.writeFileSync(entryPath, gpsLine, "utf8");
