import styles from "./ActionButtons.module.css";

function ActionButtons({ onEdit, onDelete }) {
  return (
    <div className={styles.actions}>
      <button
        className={styles.editBtn}
        onClick={onEdit}
      >
        Edit
      </button>

      <button
        className={styles.deleteBtn}
        onClick={onDelete}
      >
        Delete
      </button>
    </div>
  );
}

export default ActionButtons;