const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected successfully!"))
  .catch(err => console.error("MongoDB connection error:", err));

// Serve the React frontend (this folder is created after running 'npm run build')
app.use(express.static(path.join(__dirname, '../client/build')));

// API Route for testing
app.get('/api/status', (req, res) => {
  res.json({ message: "Server is running and connected to MongoDB!" });
});

// The "Catch-all" route: sends the React app if no API route is hit
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));