#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cwd = process.cwd();

function findPackageDir(name) {
  let dir = __dirname;
  for (let i = 0; i < 5; i++) {
    const p = path.join(dir, 'node_modules', ...name.split('/'));
    if (fs.existsSync(p)) return p;
    dir = path.resolve(dir, '..');
    if (!fs.existsSync(dir)) break;
  }
  return null;
}

function copyDir(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === 'node_modules') continue;
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function main() {
  const backendSrc = findPackageDir('@shyakatv/backend');
  const frontendSrc = findPackageDir('@shyakatv/frontend');

  if (!backendSrc && !frontendSrc) {
    console.log('Error: Could not find @shyakatv/backend or @shyakatv/frontend.');
    console.log('Run: npm install shyakatv-inventory && npx shyakatv-inventory');
    process.exit(1);
  }

  console.log('Setting up Inventory Management System...\n');

  if (backendSrc) {
    copyDir(backendSrc, path.join(cwd, 'backend'));
    console.log('  -> backend/ created');
  }
  if (frontendSrc) {
    copyDir(frontendSrc, path.join(cwd, 'frontend'));
    console.log('  -> frontend/ created');
  }

  console.log('\nDone! Run each project:');
  console.log('  cd backend  && npm install && npm start');
  console.log('  cd frontend && npm install && npm run dev');
}

main();
