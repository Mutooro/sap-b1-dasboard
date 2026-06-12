import { KPIGrid } from '@/components/dashboard/KPIGrid';
import { SalesChart } from '@/components/dashboard/SalesChart';
import { OpenOrdersTable } from '@/components/dashboard/OpenOrdersTable';
import { InventoryAlerts } from '@/components/dashboard/InventoryAlerts';
import { FinancialOverview } from '@/components/dashboard/FinancialOverview';

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Real-time overview from SAP Business One</p>
      </div>

      <FinancialOverview />

      <KPIGrid />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SalesChart />
        <OpenOrdersTable />
      </div>

      <InventoryAlerts />
    </div>
  );
}
