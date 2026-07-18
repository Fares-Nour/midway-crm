import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <h2>✈️ Midway CRM</h2>

      <NavLink to="/">🏠 Dashboard</NavLink>

      <NavLink to="/customers">👥 Customers</NavLink>

      <NavLink to="/bookings">✈️ Bookings</NavLink>

      <NavLink to="/flights">🛫 Flights</NavLink>

      <NavLink to="/payments">💳 Payments</NavLink>

      <NavLink to="/reports">📊 Reports</NavLink>

      <NavLink to="/settings">⚙️ Settings</NavLink>
    </aside>
  );
}

export default Sidebar;