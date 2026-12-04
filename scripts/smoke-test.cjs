// Loads the installed package the way Danger does and lints two commits.
// CI runs this from a project that installed the packed tarball, so only
// the published files and runtime dependencies are available.
const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const path = require('node:path');

// Resolve the plugin from the consumer project in the working directory.
const consumerRequire = createRequire(path.join(process.cwd(), 'noop.js'));

const failures = [];
globalThis.danger = {
  git: { commits: [{ message: 'feat: valid message' }, { message: 'bad' }] },
};
globalThis.fail = (message) => failures.push(message);
globalThis.warn = (message) => failures.push(message);
globalThis.message = (message) => failures.push(message);

const commitlint = consumerRequire(
  'danger-plugin-conventional-commitlint',
).default;

commitlint({ 'type-empty': [2, 'never'] }).then(() => {
  assert.equal(failures.length, 1, `expected one failure, got ${failures}`);
  assert.match(failures[0], /bad/);
  console.log(`smoke test passed on Node.js ${process.version}`);
});
