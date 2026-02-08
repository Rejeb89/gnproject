const express = require('express');
const router = express.Router();
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'admin@gn-met.tn' && password === 'gn-met2025') {
    res.json({ token: 'mock-token', user: { name: 'المشرف العام', role: 'admin' } });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});
module.exports = router;
