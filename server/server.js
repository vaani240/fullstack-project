console.log("🔥 THIS IS MY SERVER FILE");

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/', (req, res) => {
  res.send('Backend is running 🚀');
});

app.get('/health', (req, res) => {
  console.log("✅ /health route hit");
  res.json({ status: 'ok' });
});

const PORT = 5050;

app.listen(PORT, () => {
  console.log(`🚀 Server running at: http://localhost:${PORT}`);
});