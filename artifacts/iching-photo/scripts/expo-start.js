#!/usr/bin/env node
const { spawn } = require('child_process');
const port = process.env.PORT || '23031';

// Kill any process on the target port first
const { execSync } = require('child_process');
try { execSync(`fuser -k ${port}/tcp 2>/dev/null`, { timeout: 3000 }); } catch(e) {}

const env = {
  ...process.env,
  EXPO_PACKAGER_PROXY_URL: `https://${process.env.REPLIT_EXPO_DEV_DOMAIN}`,
  EXPO_PUBLIC_DOMAIN: process.env.REPLIT_DEV_DOMAIN,
  EXPO_PUBLIC_REPL_ID: process.env.REPL_ID,
  REACT_NATIVE_PACKAGER_HOSTNAME: process.env.REPLIT_DEV_DOMAIN,
};

// Use script -q to create a PTY so inquirer thinks it has an interactive terminal
const child = spawn(
  'script', ['-q', '-e', '-c',
    `npx expo start --localhost --port ${port}`,
    '/dev/null'
  ],
  { env, stdio: ['pipe', 'pipe', 'inherit'] }
);

let answered = false;
child.stdout.on('data', (data) => {
  const text = data.toString();
  process.stdout.write(data);
  // When we see the login prompt, send down-arrow then Enter to pick "Proceed anonymously"
  if (!answered && (text.includes('recommended to log in') || text.includes('Proceed anonymously'))) {
    answered = true;
    setTimeout(() => {
      child.stdin.write('\x1b[B'); // down arrow
      setTimeout(() => child.stdin.write('\r'), 50); // Enter
    }, 200);
  }
});

child.on('exit', (code) => process.exit(code || 0));
process.on('SIGTERM', () => child.kill('SIGTERM'));
process.on('SIGINT', () => child.kill('SIGINT'));
