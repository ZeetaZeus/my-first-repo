const express = require('express');
const router = express.Router();
const storageService = require('../services/storageService');
const aiService = require('../services/aiService');

storageService.init();

router.post('/create', async (req, res) => {
  try {
    const { name, biography, lifeEvents, preferences } = req.body;

    const profile = await storageService.createProfile({
      name,
      biography,
      lifeEvents: lifeEvents || [],
      preferences: preferences || {}
    });

    res.json({ success: true, profile });
  } catch (error) {
    console.error('Profile creation error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/:userId', async (req, res) => {
  try {
    const profile = await storageService.getProfile(req.params.userId);

    if (!profile) {
      return res.status(404).json({ success: false, error: 'Profile not found' });
    }

    res.json({ success: true, profile });
  } catch (error) {
    console.error('Profile retrieval error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

router.put('/:userId', async (req, res) => {
  try {
    const updates = req.body;
    const profile = await storageService.updateProfile(req.params.userId, updates);

    res.json({ success: true, profile });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/:userId/analyze', async (req, res) => {
  try {
    const profile = await storageService.getProfile(req.params.userId);

    if (!profile) {
      return res.status(404).json({ success: false, error: 'Profile not found' });
    }

    const analysis = await aiService.analyzeUserProfile(
      profile.biography,
      profile.lifeEvents,
      profile.decisionHistory
    );

    const updatedProfile = await storageService.updateProfile(req.params.userId, {
      aiAnalysis: analysis
    });

    res.json({ success: true, analysis, profile: updatedProfile });
  } catch (error) {
    console.error('Profile analysis error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/:userId/life-event', async (req, res) => {
  try {
    const profile = await storageService.getProfile(req.params.userId);

    if (!profile) {
      return res.status(404).json({ success: false, error: 'Profile not found' });
    }

    const lifeEvents = [...profile.lifeEvents, req.body];
    const updatedProfile = await storageService.updateProfile(req.params.userId, {
      lifeEvents
    });

    res.json({ success: true, profile: updatedProfile });
  } catch (error) {
    console.error('Life event addition error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
