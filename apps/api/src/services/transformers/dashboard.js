/**
 * Transform raw B1 data into dashboard-friendly KPI format
 */
const transformDashboardKPIs = (data) => {
  const { orderCounts, todayOrders, lowStockItems } = data;

  const todayRevenue = todayOrders.reduce((sum, o) => sum + (o.DocTotal || 0), 0);
  const todayOrderCount = todayOrders.length;

  return {
    kpis: [
      {
        id: 'open-orders',
        title: 'Open Orders',
        value: orderCounts.open,
        format: 'number',
        trend: 12,
        trendDirection: 'up',
        icon: 'ShoppingCart',
        color: 'blue',
      },
      {
        id: 'today-orders',
        title: 'Today\'s Orders',
        value: todayOrderCount,
        format: 'number',
        trend: 5,
        trendDirection: 'up',
        icon: 'Calendar',
        color: 'green',
      },
      {
        id: 'today-revenue',
        title: 'Today\'s Revenue',
        value: todayRevenue,
        format: 'currency',
        trend: -3,
        trendDirection: 'down',
        icon: 'DollarSign',
        color: 'emerald',
      },
      {
        id: 'low-stock',
        title: 'Low Stock Items',
        value: lowStockItems.length,
        format: 'number',
        trend: 0,
        trendDirection: 'neutral',
        icon: 'AlertTriangle',
        color: 'red',
      },
    ],
    meta: {
      generatedAt: new Date().toISOString(),
      dataSource: 'SAP B1 Service Layer',
    },
  };
};

module.exports = { transformDashboardKPIs };
