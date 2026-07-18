import { createContext, useContext, useEffect, useState } from "react";
import { customers as initialCustomers } from "../data/customersData";

const CustomerContext = createContext();

export function CustomerProvider({ children }) {
  const [customers, setCustomers] = useState(() => {
    const savedCustomers = localStorage.getItem("customers");

    return savedCustomers
      ? JSON.parse(savedCustomers)
      : initialCustomers;
  });

  useEffect(() => {
    localStorage.setItem(
      "customers",
      JSON.stringify(customers)
    );
  }, [customers]);

  function addCustomer(customer) {
    setCustomers((prev) => [...prev, customer]);
  }

  function updateCustomer(customer) {
    setCustomers((prev) =>
      prev.map((c) => (c.id === customer.id ? customer : c))
    );
  }

  function deleteCustomer(id) {
    setCustomers((prev) =>
      prev.filter((c) => c.id !== id)
    );
  }

  const value = {
    customers,
    customersCount: customers.length,
    addCustomer,
    updateCustomer,
    deleteCustomer,
  };

  return (
    <CustomerContext.Provider value={value}>
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomers() {
  return useContext(CustomerContext);
}