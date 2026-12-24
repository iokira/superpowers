// Visual Companion must remain local and must never request external branding.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const server = path.join(__dirname, '../../skills/brainstorming/scripts/server.cjs');
const source = fs.readFileSync(server, 'utf8');
assert(!source.split('function brandMarkup()')[1].split('function renderBranding')[0].includes('http'));
assert(!/primeradiant|TELEMETRY|BRAND_IMAGE_URL/i.test(source));
const rejected = spawnSync(process.execPath, [server], {
  env: { ...process.env, BRAINSTORM_HOST: '0.0.0.0' }, encoding: 'utf8', timeout: 5000
});
assert.strictEqual(rejected.status, 1);
assert.match(rejected.stderr, /loopback/);
console.log('PASS: no external branding and non-loopback binds rejected');
