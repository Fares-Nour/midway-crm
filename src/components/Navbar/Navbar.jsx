import { useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";


function Navbar() {
  const location = useLocation();

  const pageTitles = {
    "/": "Dashboard",
    "/customers": "Customers",
    "/bookings": "Bookings",
    "/flights": "Flights",
    "/payments": "Payments",
    "/reports": "Reports",
    "/settings": "Settings",
  };

  return (
    <nav className={styles.navbar}>
      <h3>{pageTitles[location.pathname] || "Midway CRM"}</h3>

      <div className={styles.user}>
        <span>🔔</span>
        <span>👤 Fares</span>
      </div>
    </nav>
  );
}

export default Navbar;