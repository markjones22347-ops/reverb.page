const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from client in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
}

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Profile Schema
const profileSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  bio: { type: String, default: '' },
  theme: {
    background: { type: String, default: '#000000' },
    text: { type: String, default: '#ffffff' },
    accent: { type: String, default: '#ff00ff' },
    font: { type: String, default: 'sans-serif' }
  },
  musicUrl: { type: String, default: '' },
  links: [{ title: String, url: String }]
});

const Profile = mongoose.model('Profile', profileSchema);

// Routes
// GET /api/profile/:username
app.get('/api/profile/:username', async (req, res) => {
  try {
    const profile = await Profile.findOne({ username: req.params.username });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/profile
app.post('/api/profile', async (req, res) => {
  try {
    const { username, bio, theme, musicUrl, links } = req.body;
    
    // Check if profile exists
    const existingProfile = await Profile.findOne({ username });
    if (existingProfile) {
      // Update existing profile
      existingProfile.bio = bio || existingProfile.bio;
      existingProfile.theme = theme || existingProfile.theme;
      existingProfile.musicUrl = musicUrl || existingProfile.musicUrl;
      existingProfile.links = links || existingProfile.links;
      await existingProfile.save();
      return res.json(existingProfile);
    }
    
    // Create new profile
    const profile = new Profile({
      username,
      bio,
      theme,
      musicUrl,
      links
    });
    
    await profile.save();
    res.status(201).json(profile);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Username already exists' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

// Serve frontend for all other routes in production
if (process.env.NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
