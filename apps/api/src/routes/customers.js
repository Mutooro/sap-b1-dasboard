const express = require('express');
const router = express.Router();
const { b1Service } = require('../services/b1/ServiceLayer');
const { filters, selects } = require('../services/b1/queries');

/**
 * GET /api/customers
 * List customers
 */
router.get('/', async (req, res, next) => {
  try {
    const data = await b1Service.get('BusinessPartners', {
      $filter: filters.activeCustomers,
      $select: selects.customerSummary,
      $top: req.query.limit || 100,
      $orderby: 'CardName',
    });
    res.json(data.value);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/customers/:cardCode
 * Get customer detail
 */
router.get('/:cardCode', async (req, res, next) => {
  try {
    const data = await b1Service.get(`BusinessPartners('${req.params.cardCode}')`, {
      $expand: 'ContactEmployees',
    });
    res.json(data);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
