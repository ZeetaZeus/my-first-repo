const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const profileRoutes = require('./routes/profile');
const decisionRoutes = require('./routes/decision');
const whatIfRoutes = require('./routes/whatif');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// Routes
app.use('/api/profile', profileRoutes);
app.use('/api/decision', decisionRoutes);
app.use('/api/whatif', whatIfRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'AI Decision Helper API is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
