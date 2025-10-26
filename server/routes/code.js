const express = require('express');
const router = express.Router();
const OpenAIService = require('../services/openai');
const SessionService = require('../services/session');

const openaiService = new OpenAIService();
const sessionService = new SessionService();

router.post('/generate', async (req, res) => {
  try {
    const { prompt, language, sessionId } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const context = await sessionService.getContext(sessionId);
    const generatedCode = await openaiService.generateCode(prompt, language, context);

    await sessionService.saveContext(sessionId, { prompt, generatedCode, language });

    res.json({
      success: true,
      code: generatedCode,
      language: language || 'javascript',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Code generation error:', error);
    res.status(500).json({ error: 'Failed to generate code', details: error.message });
  }
});

router.post('/debug', async (req, res) => {
  try {
    const { code, error, language } = req.body;

    if (!code || !error) {
      return res.status(400).json({ error: 'Code and error are required' });
    }

    const debugSuggestion = await openaiService.debugCode(code, error, language);

    res.json({
      success: true,
      suggestion: debugSuggestion,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Debug error:', error);
    res.status(500).json({ error: 'Failed to debug code', details: error.message });
  }
});

router.post('/explain', async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }

    const explanation = await openaiService.explainCode(code, language);

    res.json({
      success: true,
      explanation,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Explanation error:', error);
    res.status(500).json({ error: 'Failed to explain code', details: error.message });
  }
});

module.exports = router;
