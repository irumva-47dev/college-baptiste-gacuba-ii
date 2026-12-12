const express = require('express');
const { getDatabase } = require('../config/database');

const router = express.Router();

router.post('/visit', async (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const sessionId = typeof body.sessionId === 'string'
    ? body.sessionId.trim().slice(0, 100)
    : '';
  const path = typeof body.path === 'string'
    ? body.path.trim().slice(0, 500)
    : '';

  if (!sessionId || !path || !path.startsWith('/')) {
    return res.status(400).json({ message: 'Invalid visit data.' });
  }

  try {
    await getDatabase().collection('page_visits').insertOne({
      session_id: sessionId,
      path,
      name: typeof body.name === 'string' ? body.name.slice(0, 100) : path,
      referrer: typeof body.referrer === 'string'
        ? body.referrer.slice(0, 500)
        : '',
      visited_at: new Date()
    });
    return res.status(201).json({ message: 'Visit recorded.' });
  } catch (error) {
    console.error('Page visit save error:', error);
    return res.status(500).json({ message: 'Visit could not be recorded.' });
  }
});

module.exports = router;
