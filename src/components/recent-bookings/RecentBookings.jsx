import styles from "./RecentBookings.module.css";

const bookings = [
  {
    customer: "Ahmed Ali",
    destination: "Dubai",
    status: "Confirmed",
    price: "12,000 EGP",
  },
  {
    customer: "Sara Mohamed",
    destination: "Turkey",
    status: "Pending",
    price: "9,500 EGP",
  },
  {
    customer: "Omar Hassan",
    destination: "Saudi Arabia",
    status: "Confirmed",
    price: "7,200 EGP",
  },
];

function RecentBookings() {
  return (
    <div className={styles.card}>
      <h3>Recent Bookings</h3>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Destination</th>
            <th>Status</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking, index) => (
            <tr key={index}>
              <td>{booking.customer}</td>
              <td>{booking.destination}</td>
              <td>{booking.status}</td>
              <td>{booking.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentBookings;