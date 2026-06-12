const express = require('express');
const router = express.Router();
const FinancialsService = require('../services/b1/entities/Financials');

/**
 * GET /api/financials/pl
 * Get Profit and Loss overview
 */
router.get('/pl', async (req, res, next) => {
  try {
    const data = await FinancialsService.getProfitAndLoss();
    res.json(data);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
