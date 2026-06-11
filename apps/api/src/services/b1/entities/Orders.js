const { b1Service } = require('../ServiceLayer');
const { filters, selects, expands } = require('../queries');

/**
 * Orders Entity Service
 * Encapsulates all Orders-specific B1 operations
 */
class OrdersService {
  /**
   * Get orders list with optional filtering
   */
  async list(options = {}) {
    const params = {
      $select: selects.orderSummary,
      $orderby: 'DocDate desc',
      $top: options.limit || 100,
    };

    if (options.status) {
      params.$filter = options.status === 'open' ? filters.openOrders : filters.closedOrders;
    }

    if (options.cardCode) {
      // Sanitize: CardCode is alphanumeric + hyphens in SAP B1
      const safe = String(options.cardCode).replace(/[^A-Za-z0-9_\-]/g, '');
      const cardFilter = `CardCode eq '${safe}'`;
      params.$filter = params.$filter
        ? `${params.$filter} and ${cardFilter}`
        : cardFilter;
    }

    return b1Service.get('Orders', params);
  }

  /**
   * Get single order with lines
   */
  async getById(docEntry) {
    return b1Service.get(`Orders(${docEntry})`, {
      $select: selects.orderSummary,
      $expand: expands.orderLines,
    });
  }

  /**
   * Get order count by status using /$count (HANA SL v2 supports this natively)
   */
  async countByStatus() {
    const [open, closed] = await Promise.all([
      b1Service.count('Orders', filters.openOrders),
      b1Service.count('Orders', filters.closedOrders),
    ]);

    return {
      open,
      closed,
      total: open + closed,
    };
  }

  /**
   * Get today's orders
   */
  async today() {
    const today = new Date().toISOString().split('T')[0];
    return b1Service.get('Orders', {
      $filter: `DocDate eq '${today}'`,
      $select: selects.orderSummary,
      $orderby: 'DocNum desc',
    });
  }

  /**
   * Create new order
   */
  async create(orderData) {
    return b1Service.post('Orders', orderData);
  }

  /**
   * Update existing order
   */
  async update(docEntry, updateData) {
    return b1Service.patch('Orders', docEntry, updateData);
  }

  /**
   * Close order (set status to closed)
   */
  async close(docEntry) {
    return b1Service.patch('Orders', docEntry, {
      DocumentStatus: 'bost_Close',
    });
  }
}

module.exports = { OrdersService: new OrdersService() };

