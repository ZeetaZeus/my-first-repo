const express = require('express');
const router = express.Router();
const storageService = require('../services/storageService');
const aiService = require('../services/aiService');

router.post('/:userId/explore', async (req, res) => {
  try {
    const { pastDecision, alternativeChoice } = req.body;

    const profile = await storageService.getProfile(req.params.userId);

    if (!profile) {
      return res.status(404).json({ success: false, error: 'Profile not found' });
    }

    const prediction = await aiService.predictWhatIf(
      profile,
      pastDecision,
      alternativeChoice
    );

    const scenario = {
      pastDecision,
      alternativeChoice,
      prediction
    };

    const savedScenario = await storageService.addWhatIfScenario(
      req.params.userId,
      scenario
    );

    res.json({ success: true, scenario: savedScenario });
  } catch (error) {
    console.error('What-if exploration error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get('/:userId/scenarios', async (req, res) => {
  try {
    const profile = await storageService.getProfile(req.params.userId);

    if (!profile) {
      return res.status(404).json({ success: false, error: 'Profile not found' });
    }

    res.json({ success: true, scenarios: profile.whatIfScenarios });
  } catch (error) {
    console.error('Scenario retrieval error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
