import { useEffect, useState } from "react";
import styles from "./CustomerModal.module.css";

function CustomerModal({
  onClose,
  onSave,
  editingCustomer = null,
}) {
  const [customer, setCustomer] = useState({
    id: null,
    name: "",
    phone: "",
    email: "",
    destination: "",
    travelDate: "",
    status: "Pending",
  });

  useEffect(() => {
    if (editingCustomer) {
      setCustomer(editingCustomer);
    }
  }, [editingCustomer]);

  function handleChange(e) {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    onSave({
      ...customer,
      id: customer.id || Date.now(),
    });

    onClose();
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>
          {editingCustomer ? "Edit Customer" : "Add Customer"}
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Customer Name"
            value={customer.name}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone"
            value={customer.phone}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            placeholder="Email"
            value={customer.email}
            onChange={handleChange}
          />

          <input
            name="destination"
            placeholder="Destination"
            value={customer.destination}
            onChange={handleChange}
          />

          <input
            type="date"
            name="travelDate"
            value={customer.travelDate}
            onChange={handleChange}
          />

          <select
            name="status"
            value={customer.status}
            onChange={handleChange}
          >
            <option>Pending</option>
            <option>Confirmed</option>
            <option>Cancelled</option>
          </select>

          <div className={styles.actions}>
            <button
              type="button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit">
              {editingCustomer ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CustomerModal;