import MainLayout from "../../layouts/MainLayout";
import DashboardGrid from "../../components/dashboard-grid/DashboardGrid";
import StatCard from "../../components/statcard/StatCard";
import SalesChart from "../../components/saleschart/SalesChart";
import RecentBookings from "../../components/recent-bookings/RecentBookings";
import { dashboardStats } from "../../data/dashboardData";
import { useCustomers } from "../../context/CustomerContext";

function Dashboard() {
  const { customersCount } = useCustomers();

  const stats = dashboardStats.map((item) => {
    if (item.title === "Customers") {
      return {
        ...item,
        value: customersCount,
      };
    }

    return item;
  });

  return (
    <MainLayout>
      <DashboardGrid>
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </DashboardGrid>

      <SalesChart />
      <RecentBookings />
    </MainLayout>
  );
}

export default Dashboard;