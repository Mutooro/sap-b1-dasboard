const { b1Service } = require('../ServiceLayer');
const { filters, selects } = require('../queries');

/**
 * Items/Inventory Entity Service
 */
class ItemsService {
  async list(options = {}) {
    const params = {
      $select: selects.itemSummary,
      $top: options.limit || 100,
    };

    if (options.warehouse) {
      // Validate to prevent injection — warehouse codes are alphanumeric
      const safe = String(options.warehouse).replace(/[^A-Za-z0-9_-]/g, '');
      params.$filter = `DefaultWarehouse eq '${safe}'`;
    }

    return b1Service.get('Items', params);
  }

  async getById(itemCode) {
    return b1Service.get(`Items('${itemCode}')`, {
      $select: selects.itemSummary,
      $expand: 'ItemPrices($select=PriceList,Price)',
    });
  }

  async lowStock() {
    // Fixed: was using mismatched quotes around itItems
    return b1Service.get('Items', {
      $filter: filters.lowStock + " and ItemType eq 'itItems'",
      $select: 'ItemCode,ItemName,QuantityOnStock,MinInventory,QuantityOrderedByCustomers',
      $orderby: 'QuantityOnStock asc',
    });
  }

  async inventoryValue() {
    return b1Service.get('Items', {
      $filter: "ItemType eq 'itItems'",
      $select: 'ItemCode,ItemName,QuantityOnStock,MovingAveragePrice',
      $top: 1000,
    });
  }
}

module.exports = { ItemsService: new ItemsService() };

