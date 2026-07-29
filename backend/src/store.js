const fs = require('fs');
const path = require('path');
const { buildSeedState } = require('./seed');

const stateFile = path.join(__dirname, '..', 'data', 'state.json');

function ensureDir() {
  fs.mkdirSync(path.dirname(stateFile), { recursive: true });
}

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadState() {
  ensureDir();
  if (!fs.existsSync(stateFile)) {
    const seedState = buildSeedState();
    fs.writeFileSync(stateFile, JSON.stringify(seedState, null, 2));
    return deepClone(seedState);
  }

  const raw = fs.readFileSync(stateFile, 'utf8');
  if (!raw.trim()) {
    const seedState = buildSeedState();
    fs.writeFileSync(stateFile, JSON.stringify(seedState, null, 2));
    return deepClone(seedState);
  }

  return JSON.parse(raw);
}

function saveState(state) {
  ensureDir();
  fs.writeFileSync(stateFile, JSON.stringify(state, null, 2));
}

function mutateState(mutator) {
  const state = loadState();
  const result = mutator(state);
  saveState(state);
  return result;
}

module.exports = {
  loadState,
  saveState,
  mutateState,
  deepClone
};
