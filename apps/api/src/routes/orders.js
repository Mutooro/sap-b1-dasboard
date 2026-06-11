const express = require('express');
const router = express.Router();
const { OrdersService } = require('../services/b1/entities/Orders');

/**
 * GET /api/orders
 * List orders with optional filters
 */
router.get('/', async (req, res, next) => {
  try {
    const { status, cardCode, limit } = req.query;
    const data = await OrdersService.list({ status, cardCode, limit });
    res.json(data.value);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/orders/:id
 * Get single order detail
 */
router.get('/:id', async (req, res, next) => {
  try {
    const data = await OrdersService.getById(req.params.id);
    res.json(data);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/orders
 * Create new order
 */
router.post('/', async (req, res, next) => {
  try {
    const data = await OrdersService.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

/**
 * PATCH /api/orders/:id
 * Update order
 */
router.patch('/:id', async (req, res, next) => {
  try {
    const data = await OrdersService.update(req.params.id, req.body);
    res.json(data);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/orders/:id/close
 * Close order
 */
router.post('/:id/close', async (req, res, next) => {
  try {
    const data = await OrdersService.close(req.params.id);
    res.json(data);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
