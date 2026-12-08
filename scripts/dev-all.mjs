import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const services = [
  {
    name: 'IOTREX+IOGREEN (:5173)',
    cwd: path.join(root, 'IOGREEN'),
    cmd: 'npm',
    args: ['run', 'dev'],
  },
  {
    name: 'IOFARMS (:5175 -> /iofarms)',
    cwd: path.join(root, 'IOFARMS'),
    cmd: 'npm',
    args: ['run', 'dev'],
  },
  {
    name: 'IOFARMS API (:4000)',
    cwd: path.join(root, 'IOFARMS', 'server'),
    cmd: 'npm',
    args: ['run', 'dev'],
  },
  {
    name: 'AI Workers (:8000)',
    cwd: path.join(root, 'IOFARMS', 'ai-workers'),
    cmd: '.venv/bin/uvicorn',
    args: ['app.main:app', '--host', '0.0.0.0', '--port', '8000'],
    env: { HF_HUB_DISABLE_XET: '1' },
  },
];

const children = services.map((svc) => {
  const child = spawn(svc.cmd, svc.args, {
    cwd: svc.cwd,
    env: { ...process.env, ...(svc.env || {}) },
    stdio: 'inherit',
  });
  child.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`[${svc.name}] exited with code ${code}`);
    }
  });
  return child;
});

function shutdown() {
  for (const child of children) {
    child.kill('SIGTERM');
  }
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
console.log('\n[IOTREX Unified] Starting all services -> Open http://localhost:5173/\n');
