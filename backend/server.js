const express = require('express');
const path = require('path');
const { loadState } = require('./src/store');

const app = express();

app.use(express.json());

// API: return seeded state
app.get('/api/state', (req, res) => {
  try {
    const state = loadState();
    res.json(state);
  } catch (err) {
    res.status(500).json({ error: 'failed to load state' });
  }
});

// Serve frontend static
const frontendDir = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendDir));

app.get('*', (req, res) => {
  res.sendFile(path.join(frontendDir, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

module.exports = app;
