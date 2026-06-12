const { b1Service } = require('./src/services/b1/ServiceLayer');
const { OrdersService } = require('./src/services/b1/entities/Orders');
const { ItemsService } = require('./src/services/b1/entities/Items');
const { InvoicesService } = require('./src/services/b1/entities/Invoices');

async function run() {
  try {
    await b1Service.login();
    console.log('Login successful');

    console.log('Testing OrdersService.countByStatus()...');
    const counts = await OrdersService.countByStatus();
    console.log('Counts:', counts);

    console.log('Testing OrdersService.today()...');
    const today = await OrdersService.today();
    console.log('Today:', today?.value?.length || 0);

    console.log('Testing ItemsService.lowStock()...');
    const lowStock = await ItemsService.lowStock();
    console.log('Low stock:', lowStock?.value?.length || 0);

    console.log('Testing InvoicesService.revenueByPeriod()...');
    const revenue = await InvoicesService.revenueByPeriod('2020-01-01', '2027-01-01');
    console.log('Revenue:', revenue?.value?.length || 0);

    await b1Service.logout();
  } catch (err) {
    console.error('Error:', err.response ? err.response.data : err.message);
  }
}

run();
