import { Header } from '@/components/layout/header';
import { StatsCard } from '@/components/dashboard/stats-card';
import { RecentOrders } from '@/components/dashboard/recent-orders';
import { getDashboardStats, mockOrders } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';
import { Package, Clock, Truck, CheckCircle, DollarSign } from 'lucide-react';

export default function DashboardPage() {
  const stats = getDashboardStats();
  const recentOrders = mockOrders.slice(0, 5);

  return (
    <>
      <Header title="Dashboard" subtitle="Overview of your logistics operations" />

      <main className="p-4 lg:p-8">
        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          <StatsCard
            title="Total Orders"
            value={stats.totalOrders}
            icon={Package}
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Pending"
            value={stats.pendingOrders}
            icon={Clock}
          />
          <StatsCard
            title="In Transit"
            value={stats.inTransitOrders}
            icon={Truck}
          />
          <StatsCard
            title="Delivered"
            value={stats.deliveredOrders}
            icon={CheckCircle}
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Total Revenue"
            value={formatCurrency(stats.totalRevenue)}
            icon={DollarSign}
            trend={{ value: 15, isPositive: true }}
            className="sm:col-span-2 lg:col-span-1"
          />
        </div>

        {/* Recent Orders */}
        <div className="mt-8">
          <RecentOrders orders={recentOrders} />
        </div>
      </main>
    </>
  );
}
