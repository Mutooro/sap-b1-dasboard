const { b1Service } = require('../ServiceLayer');

class FinancialsService {
  /**
   * Get overall Profit & Loss based on ChartOfAccounts live balances
   * Fetches active revenue and expense accounts and calculates net profit.
   */
  async getProfitAndLoss() {
    const response = await b1Service.get('ChartOfAccounts', {
      $filter: "ActiveAccount eq 'tYES' and (AccountType eq 'at_Revenues' or AccountType eq 'at_Expenses')",
      $select: 'Code,Name,AccountType,Balance,AccountLevel',
    });

    let totalRevenue = 0;
    let totalExpenses = 0;
    const expenseAccounts = [];
    const revenueAccounts = [];

    (response.value || []).forEach(account => {
      // In SAP B1, revenues are stored as credits (usually negative balance)
      // and expenses as debits (positive balance)
      if (account.AccountType === 'at_Revenues') {
        const rev = (account.Balance * -1) || 0;
        totalRevenue += rev;
        if (rev !== 0) revenueAccounts.push({ ...account, Amount: rev });
      } else if (account.AccountType === 'at_Expenses') {
        const exp = account.Balance || 0;
        totalExpenses += exp;
        if (exp !== 0) expenseAccounts.push({ ...account, Amount: exp });
      }
    });

    // Sort to find top contributors
    expenseAccounts.sort((a, b) => b.Amount - a.Amount);
    revenueAccounts.sort((a, b) => b.Amount - a.Amount);

    return {
      totalRevenue,
      totalExpenses,
      netProfit: totalRevenue - totalExpenses,
      topExpenses: expenseAccounts.slice(0, 5),
      topRevenues: revenueAccounts.slice(0, 5)
    };
  }
}

module.exports = new FinancialsService();
