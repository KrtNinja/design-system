const { execFileSync } = require('node:child_process');
const { existsSync } = require('node:fs');

if (existsSync('.git')) {
  execFileSync('git', ['config', 'core.hooksPath', '.githooks']);
}
