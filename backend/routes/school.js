const express = require('express');
const { getDatabase } = require('../config/database');

const router = express.Router();

const publicCollections = {
  announcements: 'announcements'
};

router.get('/:type', async (req, res) => {
  const collectionName = publicCollections[req.params.type];
  if (!collectionName) {
    return res.status(404).json({ message: 'Unknown school data type.' });
  }
  try {
    const items = await getDatabase().collection(collectionName)
      .find()
      .sort({ date: -1, created_at: -1 })
      .limit(200)
      .toArray();
    return res.json(items.map(item => ({ ...item, id: item._id.toString() })));
  } catch (error) {
    console.error('School data load error:', error);
    return res.status(500).json({ message: 'School information could not be loaded.' });
  }
});

module.exports = router;
