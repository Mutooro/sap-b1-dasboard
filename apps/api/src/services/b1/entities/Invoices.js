const { b1Service } = require('../ServiceLayer');
const { filters, selects } = require('../queries');

/**
 * Invoices Entity Service
 */
class InvoicesService {
  async list(options = {}) {
    const params = {
      $select: selects.invoiceSummary,
      $orderby: 'DocDate desc',
      $top: options.limit || 100,
    };

    if (options.status) {
      params.$filter = options.status === 'open' ? filters.openOrders : filters.closedOrders;
    }

    return b1Service.get('Invoices', params);
  }

  async getById(docEntry) {
    return b1Service.get(`Invoices(${docEntry})`, {
      $select: selects.invoiceSummary,
      $expand: 'DocumentLines($select=LineNum,ItemCode,ItemDescription,Quantity,Price,LineTotal)',
    });
  }

  async revenueByPeriod(startDate, endDate) {
    return b1Service.get('Invoices', {
      $filter: `DocDate ge '${startDate}' and DocDate le '${endDate}' and DocumentStatus eq 'bost_Close'`,
      $select: 'DocEntry,DocNum,DocTotal,DocDate',
    });
  }
}

module.exports = { InvoicesService: new InvoicesService() };
