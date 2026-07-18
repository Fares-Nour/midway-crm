import styles from "./StatusBadge.module.css";

function StatusBadge({ status }) {
  let badgeClass = "";

  switch (status) {
    case "Confirmed":
      badgeClass = styles.confirmed;
      break;

    case "Pending":
      badgeClass = styles.pending;
      break;

    case "Cancelled":
      badgeClass = styles.cancelled;
      break;

    default:
      badgeClass = styles.pending;
  }

  return (
    <span className={`${styles.badge} ${badgeClass}`}>
      {status}
    </span>
  );
}

export default StatusBadge;