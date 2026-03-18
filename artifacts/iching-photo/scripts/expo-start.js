#!/usr/bin/env node
/**
 * Expo start wrapper:
 * - Kills $PORT before starting so no "Use port X instead?" prompt
 * - Pipes stdin only; stdout+stderr are fully inherited (Metro HTTP unblocked)
 * - Sends timed answers to handle any prompts that appear:
 *     t=2s  → Enter  (accepts port-change Y/n)
 *     t=10s → ↓+Enter (picks "Proceed anonymously" on login prompt)
 *     t=15s → ↓+Enter (retry in case it appeared a bit later)
 */
const { spawn, execSync } = require('child_process');

const port = process.env.PORT || '23031';

function killPort(p) {
  try { execSync(`fuser -k -9 ${p}/tcp 2>/dev/null`, { timeout: 5000 }); } catch(e) {}
}

killPort(port);
killPort(String(Number(port) + 1));
execSync('sleep 2');

const env = {
  ...process.env,
  EXPO_PACKAGER_PROXY_URL: `https://${process.env.REPLIT_EXPO_DEV_DOMAIN}`,
  EXPO_PUBLIC_DOMAIN: process.env.REPLIT_DEV_DOMAIN,
  EXPO_PUBLIC_REPL_ID: process.env.REPL_ID,
  REACT_NATIVE_PACKAGER_HOSTNAME: process.env.REPLIT_DEV_DOMAIN,
};

const child = spawn(
  'npx', ['expo', 'start', '--localhost', '--port', port],
  {
    env,
    // stdin piped so we can write answers; stdout+stderr direct so Metro HTTP is unblocked
    stdio: ['pipe', 'inherit', 'inherit'],
  }
);

function send(str) {
  try { child.stdin.write(str); } catch(e) {}
}

// t=2s: press Enter in case port-change prompt is showing (accepts "Y")
setTimeout(() => send('\r'), 2000);

// t=10s: arrow-down + Enter to pick "Proceed anonymously" on the login prompt
setTimeout(() => { send('\x1b[B'); setTimeout(() => send('\r'), 80); }, 10000);

// t=16s: retry in case it appeared slightly later
setTimeout(() => { send('\x1b[B'); setTimeout(() => send('\r'), 80); }, 16000);

child.on('exit', (code) => process.exit(code || 0));
process.on('SIGTERM', () => { killPort(port); child.kill('SIGTERM'); });
process.on('SIGINT',  () => { killPort(port); child.kill('SIGINT'); });
