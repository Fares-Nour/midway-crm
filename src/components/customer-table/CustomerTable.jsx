import { useState } from "react";
import styles from "./CustomerTable.module.css";
import CustomerModal from "../customer-modal/CustomerModal";
import StatusBadge from "../status-badge/StatusBadge";
import ActionButtons from "../action-buttons/ActionButtons";
import { useCustomers } from "../../context/CustomerContext";

function CustomerTable() {
  const {
    customers,
    addCustomer,
    updateCustomer,
    deleteCustomer,
  } = useCustomers();

  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  function handleSaveCustomer(customer) {
    if (editingCustomer) {
      updateCustomer(customer);
    } else {
      addCustomer(customer);
    }

    setEditingCustomer(null);
    setShowModal(false);
  }

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) return;

    deleteCustomer(id);
  }

  function handleEdit(customer) {
    setEditingCustomer(customer);
    setShowModal(true);
  }

  const filteredCustomers = customers.filter((customer) => {
    return (
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm) ||
      customer.destination.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <>
      <div className={styles.card}>
        <div className={styles.header}>
          <h2>Customers</h2>

          <div className={styles.actions}>
            <input
              type="text"
              placeholder="🔍 Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.search}
            />

            <button
              className={styles.addBtn}
              onClick={() => {
                setEditingCustomer(null);
                setShowModal(true);
              }}
            >
              + Add Customer
            </button>
          </div>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Destination</th>
              <th>Travel Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.name}</td>
                  <td>{customer.phone}</td>
                  <td>{customer.email}</td>
                  <td>{customer.destination}</td>
                  <td>{customer.travelDate}</td>

                  <td>
                    <StatusBadge status={customer.status} />
                  </td>

                  <td>
                    <ActionButtons
                      onEdit={() => handleEdit(customer)}
                      onDelete={() => handleDelete(customer.id)}
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  style={{
                    textAlign: "center",
                    padding: "20px",
                  }}
                >
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <CustomerModal
          onClose={() => {
            setShowModal(false);
            setEditingCustomer(null);
          }}
          onSave={handleSaveCustomer}
          editingCustomer={editingCustomer}
        />
      )}
    </>
  );
}

export default CustomerTable;