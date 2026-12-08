import * as nodeFs from "node:fs";

const destinationLine =
  "You have arrived at your destination. I have no idea where this is, " +
  "but the blue dot insists we are home.";

// The unit announces arrival with total confidence —
// then admits it has no idea where "here" is.
nodeFs.mkdirSync("/output", { recursive: true });
const targetFile = "/output/entry.txt";
nodeFs.writeFileSync(targetFile, destinationLine, "utf8");
