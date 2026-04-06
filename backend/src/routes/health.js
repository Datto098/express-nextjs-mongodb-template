const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'Backend is connected and healthy',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
