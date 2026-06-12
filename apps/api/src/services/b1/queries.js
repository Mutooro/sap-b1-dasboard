/**
 * Common OData Query Builders for SAP B1
 */

/**
 * Build OData filter string
 */
const buildFilter = (conditions) => {
  if (!conditions || conditions.length === 0) return '';
  return conditions.join(' and ');
};

/**
 * Common filter presets
 */
const filters = {
  openOrders: "DocumentStatus eq 'bost_Open'",
  closedOrders: "DocumentStatus eq 'bost_Close'",
  activeCustomers: "CardType eq 'cCustomer' and Frozen eq 'N'",
  activeItems: "ItemType eq 'itItems' and Frozen eq 'tNO'",
  lowStock: "QuantityOnStock lt MinInventory",
  today: (dateField) => `${dateField} eq '${new Date().toISOString().split('T')[0]}'`,
  dateRange: (dateField, start, end) => `${dateField} ge '${start}' and ${dateField} le '${end}'`,
};

/**
 * Common select presets
 */
const selects = {
  orderSummary: 'DocEntry,DocNum,CardCode,CardName,DocTotal,DocDate,DocDueDate,DocumentStatus',
  customerSummary: 'CardCode,CardName,CardType,Phone1,EmailAddress,Balance,Currency',
  itemSummary: 'ItemCode,ItemName,ItemType,QuantityOnStock,QuantityOrderedByCustomers,QuantityOrderedFromVendors,MovingAveragePrice,DefaultWarehouse',
  invoiceSummary: 'DocEntry,DocNum,CardCode,CardName,DocTotal,DocDate,DocumentStatus',
};

/**
 * Common expand presets
 */
const expands = {
  orderLines: 'DocumentLines($select=LineNum,ItemCode,ItemDescription,Quantity,Price,LineTotal)',
  customerContacts: 'ContactEmployees($select=InternalCode,FirstName,LastName,Phone,Email)',
  itemPrices: 'ItemPrices($select=PriceList,Price)',
};

module.exports = {
  buildFilter,
  filters,
  selects,
  expands,
};
