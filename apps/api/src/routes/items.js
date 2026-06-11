const express = require('express');
const router = express.Router();
const { ItemsService } = require('../services/b1/entities/Items');

/**
 * GET /api/items
 * List items
 */
router.get('/', async (req, res, next) => {
  try {
    const { warehouse, limit } = req.query;
    const data = await ItemsService.list({ warehouse, limit });
    res.json(data.value);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/items/:itemCode
 * Get item detail
 */
router.get('/:itemCode', async (req, res, next) => {
  try {
    const data = await ItemsService.getById(req.params.itemCode);
    res.json(data);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/items/low-stock
 * Get low stock items
 */
router.get('/alerts/low-stock', async (req, res, next) => {
  try {
    const data = await ItemsService.lowStock();
    res.json(data.value);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
