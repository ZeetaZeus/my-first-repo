const express = require('express');
const router = express.Router();
const storageService = require('../services/storageService');
const aiService = require('../services/aiService');

router.post('/:userId/predict', async (req, res) => {
  try {
    const { description, context, timeframe, options } = req.body;

    const profile = await storageService.getProfile(req.params.userId);

    if (!profile) {
      return res.status(404).json({ success: false, error: 'Profile not found' });
    }

    const currentDecision = {
      description,
      context,
      timeframe
    };

    const prediction = await aiService.predictFutureDecision(
      profile,
      currentDecision,
      options
    );

    res.json({ success: true, prediction });
  } catch (error) {
    console.error('Decision prediction error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/:userId/record', async (req, res) => {
  try {
    const decision = await storageService.addDecisionToHistory(
      req.params.userId,
      req.body
    );

    res.json({ success: true, decision });
  } catch (error) {
    console.error('Decision recording error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/:userId/history', async (req, res) => {
  try {
    const profile = await storageService.getProfile(req.params.userId);

    if (!profile) {
      return res.status(404).json({ success: false, error: 'Profile not found' });
    }

    res.json({ success: true, history: profile.decisionHistory });
  } catch (error) {
    console.error('Decision history retrieval error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
