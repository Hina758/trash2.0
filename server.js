const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

const DATA_FILE = path.join(__dirname, 'leaderboard.json');

// 점수 저장 API
app.post('/api/score', (req, res) => {
  const { name, score } = req.body;
  if (!name || typeof score !== 'number') return res.status(400).send("Invalid data");

  let leaderboard = [];
  if (fs.existsSync(DATA_FILE)) {
    leaderboard = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  }

  leaderboard.push({ name, score });
  leaderboard.sort((a, b) => b.score - a.score);
  leaderboard = leaderboard.slice(0, 10); // 상위 10명만

  fs.writeFileSync(DATA_FILE, JSON.stringify(leaderboard, null, 2));
  res.send({ message: 'Score saved' });
});

// 순위표 조회 API
app.get('/api/leaderboard', (req, res) => {
  if (!fs.existsSync(DATA_FILE)) return res.json([]);
  const leaderboard = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  res.json(leaderboard);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
