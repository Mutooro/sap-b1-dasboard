/**
 * SAP B1 Entity Type Definitions
 * @typedef {Object} B1Order
 * @property {number} DocEntry
 * @property {number} DocNum
 * @property {string} CardCode
 * @property {string} CardName
 * @property {number} DocTotal
 * @property {string} DocDate
 * @property {string} DocDueDate
 * @property {string} DocumentStatus - 'bost_Open' | 'bost_Close'
 * @property {B1OrderLine[]} DocumentLines
 */

/**
 * @typedef {Object} B1OrderLine
 * @property {number} LineNum
 * @property {string} ItemCode
 * @property {string} ItemDescription
 * @property {number} Quantity
 * @property {number} Price
 * @property {number} LineTotal
 * @property {string} WarehouseCode
 */

/**
 * @typedef {Object} B1BusinessPartner
 * @property {string} CardCode
 * @property {string} CardName
 * @property {string} CardType - 'cCustomer' | 'cSupplier' | 'cLid'
 * @property {string} Phone1
 * @property {string} EmailAddress
 * @property {number} Balance
 */

/**
 * @typedef {Object} B1Item
 * @property {string} ItemCode
 * @property {string} ItemName
 * @property {string} ItemType - 'itItems' | 'itLabor' | 'itTravel' | 'itFixedAssets'
 * @property {number} OnHand
 * @property {number} IsCommited
 * @property {number} OnOrder
 * @property {number} AvgPrice
 */

/**
 * @typedef {Object} B1Invoice
 * @property {number} DocEntry
 * @property {number} DocNum
 * @property {string} CardCode
 * @property {number} DocTotal
 * @property {string} DocDate
 * @property {string} DocumentStatus
 */

/**
 * @typedef {Object} DashboardKPI
 * @property {string} title
 * @property {number|string} value
 * @property {string} [format] - 'currency' | 'number' | 'percentage'
 * @property {number} [trend]
 * @property {string} [trendDirection] - 'up' | 'down' | 'neutral'
 */

export const Types = {};
