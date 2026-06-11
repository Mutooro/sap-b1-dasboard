const express = require('express');
const router = express.Router();
const { OrdersService } = require('../services/b1/entities/Orders');
const { InvoicesService } = require('../services/b1/entities/Invoices');
const { ItemsService } = require('../services/b1/entities/Items');
const { transformDashboardKPIs } = require('../services/transformers/dashboard');
const { cache } = require('../services/cache/redis');

/**
 * GET /api/dashboard/kpi
 * Dashboard KPI data — cached for 60 seconds to reduce SAP B1 load
 */
router.get('/kpi', async (req, res, next) => {
  try {
    const CACHE_KEY = 'dashboard:kpi';
    const cached = await cache.get(CACHE_KEY);
    if (cached) {
      return res.json({ ...cached, _cached: true });
    }

    const [orderCounts, todayOrders, lowStockItems] = await Promise.all([
      OrdersService.countByStatus(),
      OrdersService.today(),
      ItemsService.lowStock(),
    ]);

    const kpis = transformDashboardKPIs({
      orderCounts,
      todayOrders: todayOrders.value || [],
      lowStockItems: lowStockItems.value || [],
    });

    await cache.set(CACHE_KEY, kpis, 60);
    res.json(kpis);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/dashboard/sales-chart?period=month|year
 * Sales data for charts — cached for 5 minutes
 */
router.get('/sales-chart', async (req, res, next) => {
  try {
    const { period = 'month' } = req.query;
    const CACHE_KEY = `dashboard:sales-chart:${period}`;
    const cached = await cache.get(CACHE_KEY);
    if (cached) {
      return res.json(cached);
    }

    const now = new Date();
    const monthsBack = period === 'year' ? 12 : 1;
    const startDate = new Date(now.getFullYear(), now.getMonth() - monthsBack, 1)
      .toISOString()
      .split('T')[0];
    const endDate = now.toISOString().split('T')[0];

    const invoices = await InvoicesService.revenueByPeriod(startDate, endDate);
    const data = invoices.value || [];

    await cache.set(CACHE_KEY, data, 300); // 5 min
    res.json(data);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
