const { b1Service } = require('./src/services/b1/ServiceLayer');

async function run() {
  try {
    await b1Service.login();

    // Let's get ALL accounts and see which ones are title vs active
    const response = await b1Service.get('ChartOfAccounts', {
      $filter: "AccountType eq 'at_Revenues' or AccountType eq 'at_Expenses'",
      $select: 'Code,Name,AccountType,Balance,ActiveAccount,AccountLevel,FatherAccountKey'
    });
    
    response.value.forEach(acc => {
        if (acc.Balance !== 0) {
            console.log(`[${acc.AccountType}] Lvl ${acc.AccountLevel} | Active? ${acc.ActiveAccount} | ${acc.Name}: ${acc.Balance}`);
        }
    });

    await b1Service.logout();
  } catch (err) {
    console.error('Error:', err.response ? err.response.data : err.message);
  }
}

run();
