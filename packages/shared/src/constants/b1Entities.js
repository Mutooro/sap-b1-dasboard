/**
 * SAP B1 Service Layer Entity Names
 */
export const B1_ENTITIES = {
  ORDERS: 'Orders',
  INVOICES: 'Invoices',
  DELIVERY_NOTES: 'DeliveryNotes',
  PURCHASE_ORDERS: 'PurchaseOrders',
  GOODS_RECEIPT: 'GoodsReceiptPO',
  GOODS_ISSUE: 'InventoryGenExit',
  BUSINESS_PARTNERS: 'BusinessPartners',
  ITEMS: 'Items',
  WAREHOUSES: 'Warehouses',
  EMPLOYEES: 'EmployeesInfo',
  SALES_PERSONS: 'SalesPersons',
  CHART_OF_ACCOUNTS: 'ChartOfAccounts',
  JOURNAL_ENTRIES: 'JournalEntries',
  CONTACTS: 'BusinessPartners\'\'/ContactEmployees',
  ACTIVITIES: 'Activities',
  USER_TABLES: 'UserTablesMD',
  USER_FIELDS: 'UserFieldsMD',
};

/**
 * Document Status Constants
 */
export const DOC_STATUS = {
  OPEN: 'bost_Open',
  CLOSED: 'bost_Close',
  ALL: 'bost_All',
};

/**
 * Card Type Constants
 */
export const CARD_TYPE = {
  CUSTOMER: 'cCustomer',
  SUPPLIER: 'cSupplier',
  LEAD: 'cLid',
};

/**
 * Item Type Constants
 */
export const ITEM_TYPE = {
  ITEMS: 'itItems',
  LABOR: 'itLabor',
  TRAVEL: 'itTravel',
  FIXED_ASSETS: 'itFixedAssets',
};

/**
 * OData Query Options
 */
export const ODATA_OPTIONS = {
  SELECT: '$select',
  FILTER: '$filter',
  EXPAND: '$expand',
  ORDERBY: '$orderby',
  TOP: '$top',
  SKIP: '$skip',
  COUNT: '$count',
  INLINE_COUNT: '$inlinecount',
};

export const DEFAULT_PAGE_SIZE = 100;
