import styles from "./DashboardGrid.module.css";

function DashboardGrid({ children }) {
  return (
    <div className={styles.grid}>
      {children}
    </div>
  );
}

export default DashboardGrid;