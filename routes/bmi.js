const router = require('express').Router();
const auth = require('../middleware/auth');
const BmiHistory = require('../models/BmiHistory');

// Save BMI calculation
router.post('/', auth, async (req, res) => {
  try {
    const { height, weight, bmi } = req.body;
    
    const bmiEntry = new BmiHistory({
      userId: req.user.id,
      height,
      weight,
      bmi
    });

    await bmiEntry.save();
    res.status(201).json(bmiEntry);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's BMI history
router.get('/history', auth, async (req, res) => {
  try {
    const history = await BmiHistory.find({ userId: req.user.id })
      .sort({ timestamp: -1 });
    res.json(history);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's latest BMI calculation
router.get('/latest', auth, async (req, res) => {
  try {
    const latest = await BmiHistory.findOne({ userId: req.user.id })
      .sort({ timestamp: -1 });
    res.json(latest);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;