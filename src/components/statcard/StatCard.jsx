import styles from "./StatCard.module.css";
import {
  FaUsers,
  FaPlaneDeparture,
  FaMoneyBillWave,
  FaPhoneAlt,
} from "react-icons/fa";

function StatCard({ title, value, icon, growth, color }) {
 const icons = {
  users: <FaUsers />,
  plane: <FaPlaneDeparture />,
  money: <FaMoneyBillWave />,
  phone: <FaPhoneAlt />,
};
  return (

    <div className={styles.card}>
      <div className={styles.header}>
        <div
          className={styles.icon}
          style={{ backgroundColor: `${color}20`, color }}
        >
          {icons[icon]}
        </div>

        <span className={styles.growth}>{growth}</span>
      </div>

      <h2 style={{ color }}>{value}</h2>

      <p>{title}</p>
    </div>
  );
}

export default StatCard;