const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const Anthropic = require('@anthropic-ai/sdk');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST'],
  credentials: true,
}));
app.use(express.json());

const anthropic = new Anthropic.default({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const MOCK_DATA = {
  "roast": "Your primary food group is 'dust' and your sleep schedule looks like a Morse code SOS. You're not a human, you're a collection of poor decisions held together by caffeine and spite.",
  "diagnosis": "Acute Digital Scurvy with a side of Existential Vertigo.",
  "debunk": "You don't actually have scurvy—you just haven't seen a vegetable since the Obama administration. Your symptoms are caused by Blue Light poisoning and a complete lack of Vitamin D.",
  "keystone_habit": "Phone in bed",
  "keystone_reason": "This is the root of your destruction. It delays your sleep, ruins your focus, and ensures you start every day reactive rather than proactive.",
  "dependency_graph": {
    "nodes": [
      {"id": "Phone in bed", "severity": 9, "category": "sleep"},
      {"id": "Sleep less than 6 hours", "severity": 8, "category": "sleep"},
      {"id": "Doom scroll 3+ hours", "severity": 7, "category": "mind"},
      {"id": "Irregular sleep schedule", "severity": 6, "category": "sleep"},
      {"id": "Caffeine after 6pm", "severity": 5, "category": "vices"}
    ],
    "links": [
      {"source": "Phone in bed", "target": "Sleep less than 6 hours", "label": "causes"},
      {"source": "Phone in bed", "target": "Doom scroll 3+ hours", "label": "leads to"},
      {"source": "Sleep less than 6 hours", "target": "Irregular sleep schedule", "label": "forces"},
      {"source": "Caffeine after 6pm", "target": "Phone in bed", "label": "triggers"}
    ]
  },
  "plan": [
    {"day": 1, "action": "Leave phone in another room 1 hour before bed", "why": "Melatonin production requires darkness and lack of blue light stimulation.", "difficulty": "easy"},
    {"day": 2, "action": "No caffeine after 2 PM", "why": "Caffeine half-life is 6 hours; it stays in your system longer than you think.", "difficulty": "medium"},
    {"day": 3, "action": "10-minute morning walk without your phone", "why": "Natural sunlight exposure resets your circadian rhythm.", "difficulty": "easy"},
    {"day": 4, "action": "Write down 3 things you did instead of scrolling", "why": "Reinforces dopamine loops for healthy behavior.", "difficulty": "easy"},
    {"day": 5, "action": "Turn off all notifications at 8 PM", "why": "Reduces cortisol spikes from digital pings.", "difficulty": "medium"},
    {"day": 6, "action": "Read a physical book for 20 minutes", "why": "Prepares the brain for deep wave sleep.", "difficulty": "hard"},
    {"day": 7, "action": "Wake up at the same time as yesterday", "why": "Anchors your internal clock for long-term stability.", "difficulty": "medium"}
  ],
  "survival_odds": "64%",
  "survival_subtitle": "You might make it to Tuesday if you stop looking at pixels."
};

app.post('/api/analyze', async (req, res) => {
  try {
    const { habits } = req.body;

    if (!habits || !Array.isArray(habits) || habits.length === 0) {
      return res.status(400).json({ error: 'Please provide an array of habits' });
    }

    // MOCK MODE: If key is missing or is the placeholder, return mock data
    if (!process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY.includes('your_key_here')) {
      console.log('--- MOCK MODE ACTIVE ---');
      // Slightly adapt mock data to include one or two of the user's habits if available
      const customMock = { ...MOCK_DATA };
      if (habits.length > 0) {
        customMock.keystone_habit = habits[0];
        customMock.dependency_graph.nodes[0].id = habits[0];
      }
      return setTimeout(() => res.json(customMock), 2000); // Simulate API delay
    }

    const systemPrompt = `You are a brutal, honest AI health analyst with dark humor and real medical knowledge.
Analyze the user's bad health habits and respond ONLY in this exact JSON (no markdown):
{
  "roast": "darkly funny 2-sentence roast of their overall habit profile",
  "diagnosis": "their dramatic WebMD worst fear in one sentence",
  "debunk": "why they probably don't have that — scientific but witty, 2-3 sentences",
  "keystone_habit": "the single most impactful habit to fix first",
  "keystone_reason": "why this is the root cause — 2 sentences",
  "dependency_graph": {
    "nodes": [
      {"id": "habit_name", "severity": 1-10, "category": "sleep|food|movement|mind|vices"}
    ],
    "links": [
      {"source": "habit_a", "target": "habit_b", "label": "causes"}
    ]
  },
  "plan": [
    {"day": 1, "action": "specific tiny action", "why": "one sentence science reason", "difficulty": "easy|medium|hard"}
  ],
  "survival_odds": "73%",
  "survival_subtitle": "a darkly funny subtitle for the survival odds"
}
Only return valid JSON. No explanation, no markdown fences. Make sure the dependency_graph nodes include ALL the habits the user confessed, and the links represent realistic causal relationships. The plan should have exactly 7 days. The keystone_habit must match one of the node ids exactly.`;

    const userMessage = `My confessed habits are: ${habits.join(', ')}`;

    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1500,
      system: systemPrompt,
      messages: [
        { role: 'user', content: userMessage }
      ],
    });

    const text = response.content[0].text;
    
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (parseErr) {
      console.error('JSON parse error:', parseErr.message);
      console.error('Raw response:', text);
      return res.status(500).json({ error: 'AI returned invalid JSON. Please try again.' });
    }

    res.json(parsed);
  } catch (err) {
    console.error('API error:', err.message);
    res.status(500).json({ error: 'Failed to analyze habits. Please try again.' });
  }
});


app.listen(PORT, () => {
  console.log(`DESTRUCT server running on http://localhost:${PORT}`);
});
