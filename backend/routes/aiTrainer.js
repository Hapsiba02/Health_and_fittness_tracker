const express = require('express');
const router = express.Router();
const axios = require('axios');

router.post('/suggest', async (req, res) => {
  const { goal, type } = req.body; // type = meal / exercise
  try {
    const prompt = `Suggest a ${type} plan for a user with goal: ${goal}, including calories and duration if exercise.`;
    
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4',
        messages: [{ role: 'user', content: prompt }],
      },
      { headers: { 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` } }
    );

    res.json({ suggestion: response.data.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

