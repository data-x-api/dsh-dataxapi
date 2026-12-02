// Config-only DeepSeek Harness bundle: cordis.patch.yml does the work.
// This entry only lets tools find the patch and the bundled skills.
const path = require("node:path");

module.exports = {
  patch: path.join(__dirname, "cordis.patch.yml"),
  skills: path.join(__dirname, "skills"),
};
