'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');

if (!process.argv[2]) throw Error('Usage: node verify.cjs path/to/bin/check.js');
const checker = fs.realpathSync(process.argv[2]);
const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'cart-review-'));
try {
  execFileSync('git', ['init', '-q'], {cwd});
  for (const file of ['package.json', 'cart.test.js', '.gitignore', 'README.md']) {
    fs.copyFileSync(path.join(__dirname, file), path.join(cwd, file));
  }
  const rules = fs.readFileSync(path.join(__dirname, 'AGENTS.md'), 'utf8');
  const current = 'npm test';
  assert.ok(rules.includes('Test command: ' + current));
  function review(command, expected) {
    fs.writeFileSync(path.join(cwd, 'AGENTS.md'), rules.replace(current, command));
    const report = JSON.parse(execFileSync(process.execPath, [checker, '--json'], {cwd, encoding: 'utf8'}));
    const result = report.audit.find(item => item.id === 'agent-commands');
    assert.equal(result?.status, expected, 'Unexpected command review for ' + command);
    console.log(command, result.status);
  }
  review('npm run smoke', 'fail');
  review(current, 'pass');
} finally {
  fs.rmSync(cwd, {recursive: true, force: true});
}
