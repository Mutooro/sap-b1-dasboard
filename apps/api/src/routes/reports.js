const express = require('express');
const router = express.Router();
const { b1Service } = require('../services/b1/ServiceLayer');

/**
 * GET /api/reports/sales-by-salesperson
 */
router.get('/sales-by-salesperson', async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    const data = await b1Service.get('Invoices', {
      $filter: `DocDate ge '${startDate}' and DocDate le '${endDate}'`,
      $select: 'DocEntry,SalesPersonCode,DocTotal',
      $top: 1000,
    });
    res.json(data.value);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/reports/top-customers
 */
router.get('/top-customers', async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;
    const data = await b1Service.get('BusinessPartners', {
      $filter: "CardType eq 'cCustomer'",
      $select: 'CardCode,CardName,Balance',
      $orderby: 'Balance desc',
      $top: limit,
    });
    res.json(data.value);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
