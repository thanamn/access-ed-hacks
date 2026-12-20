/* Cross-platform `npm test`: starts a local static server if one is not already running on :4173,
   then runs tests/smoke.mjs, then stops the server it started. */
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = process.env.PORT || '4173';
const base = `http://127.0.0.1:${port}/`;
const smoke = path.join(root, 'tests', 'smoke.mjs');

import http from 'node:http';

// Minimal reachability probe (node:http avoids an undici keep-alive assertion seen on Node 24).
function reachable() {
  return new Promise((resolve) => {
    const req = http.get({ host: '127.0.0.1', port, path: '/', timeout: 1500 }, (res) => {
      res.resume();
      resolve(res.statusCode === 200);
    });
    req.on('timeout', () => { req.destroy(); resolve(false); });
    req.on('error', () => resolve(false));
  });
}

async function waitForServer(tries = 40) {
  for (let i = 0; i < tries; i++) {
    if (await reachable()) return true;
    await new Promise((r) => setTimeout(r, 200));
  }
  return false;
}

function runSmoke() {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [smoke], {
      cwd: root,
      stdio: 'inherit',
      env: { ...process.env, BASE_URL: base }
    });
    child.on('exit', (code) => resolve(code ?? 1));
  });
}

let server = null;
if (!(await reachable())) {
  server = spawn('python', ['-m', 'http.server', port, '--bind', '127.0.0.1'], {
    cwd: root,
    stdio: 'ignore'
  });
  server.on('error', (err) => console.error('Could not start python static server:', err.message));
  const up = await waitForServer();
  if (!up) {
    console.error(`Static server did not come up on ${base}. Run "npm run serve" in another terminal.`);
    server.kill();
    process.exit(1);
  }
}

const code = await runSmoke();
if (server) server.kill();
process.exit(code);
