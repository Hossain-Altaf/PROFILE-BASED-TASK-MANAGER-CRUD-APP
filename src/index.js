require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());


// Auth routes
const authRoutes = require('../routes/authRoutes');
app.use('/api/auth', authRoutes);

const taskRoutes = require('../routes/taskRoutes');
app.use('/api/tasks', taskRoutes);
app.get('/', (req, res) => {
  res.send('Profile Task Manager API is running');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
