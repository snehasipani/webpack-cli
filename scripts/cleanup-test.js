const fs = require("node:fs");
const { join } = require("node:path");
const collectTestFolders = require("./utils");

const outputDirectories = [
  "bin",
  "binary",
  "dist",
  "test",
  "test-assets",
  "test-plugin",
  "test-loader",
  "test-cache-path",
  "test-locate-cache",
  "stats.json",
];

// Match known test/build output artifacts (files or directories).
// Strategy is used only to detect parent test folders that need cleanup.
const folderStrategy = (_stats, file) => outputDirectories.includes(file);

const cleanupOutputDirs = () => {
  for (const outputFolder of collectTestFolders(folderStrategy)) {
    for (const dir of outputDirectories) {
      fs.rmSync(join(outputFolder, dir), { recursive: true, force: true });
    }
  }
};

module.exports = cleanupOutputDirs;
