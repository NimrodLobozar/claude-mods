// Syncs ~/.claude/settings.json with settings/settings.json in this repo.
//   node sync-settings.cjs push   local -> repo, commit and push
//   node sync-settings.cjs pull   repo -> local (old file kept as settings.json.bak)
//   node sync-settings.cjs auto   (default; run by the SessionStart hook) picks the
//                                 direction from what changed since the last sync
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const repo = path.dirname(__dirname);
const copy = path.join(__dirname, 'settings.json');
const local = path.join(os.homedir(), '.claude', 'settings.json');
const stateFile = path.join(os.homedir(), '.claude', 'settings-sync.state');

const git = (...args) => execFileSync('git', ['-C', repo, ...args], {
  stdio: ['ignore', 'pipe', 'pipe'], timeout: 20000,
  env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
}).toString();
const read = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n') : null);
const hash = (s) => (s == null ? null : crypto.createHash('sha256').update(s).digest('hex'));
const saveState = (s) => fs.writeFileSync(stateFile, hash(s));

function push(text) {
  fs.writeFileSync(copy, text);
  git('add', 'settings/settings.json');
  try { git('diff', '--cached', '--quiet'); } catch {
    git('commit', '--quiet', '-m', `Update settings.json from ${os.hostname()}`);
    git('push', '--quiet');
    console.log('settings-sync: pushed local settings.json to claude-mods.');
  }
  saveState(text);
}

function pull(text) {
  if (fs.existsSync(local)) fs.copyFileSync(local, local + '.bak');
  fs.mkdirSync(path.dirname(local), { recursive: true });
  fs.writeFileSync(local, text);
  saveState(text);
  console.log('settings-sync: updated settings.json from claude-mods (takes full effect next session).');
}

function main() {
  const mode = process.argv.find((a) => ['push', 'pull', 'auto'].includes(a)) || 'auto';
  try { git('pull', '--rebase', '--quiet'); } catch (e) {
    if (mode !== 'auto') throw e;
    return console.error('settings-sync: git pull failed (offline?), skipped.');
  }
  const L = read(local), R = read(copy);
  if (mode === 'push') return push(L);
  if (mode === 'pull') return pull(R);

  const S = fs.existsSync(stateFile) ? fs.readFileSync(stateFile, 'utf8').trim() : null;
  if (L === R) return saveState(L);
  if (R == null || S === hash(R)) return push(L);   // only local changed
  if (L == null || S === hash(L)) return pull(R);   // only repo changed
  console.log('settings-sync: settings.json changed both here and in claude-mods; nothing synced. '
    + 'Run sync-settings.cjs push (keep this device\'s) or pull (take the repo\'s).');
}

try { main(); } catch (e) { console.error('settings-sync failed: ' + e.message); }
