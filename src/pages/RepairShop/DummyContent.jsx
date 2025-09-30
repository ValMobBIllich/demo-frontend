import styles from "./RepairShop.module.css";

export default function ShopSidebar() {
  return (
    <>
      <div className={`${styles.section} ${styles.mutable}`}>
        <h2>Active Repair Orders</h2>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Car</th>
              <th>Service</th>
              <th>Status</th>
              <th>Estimated Completion</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#CR-2051</td>
              <td>VW ID3</td>
              <td>Battery Replacement</td>
              <td>
                <span
                  className={`${styles["status"]} ${styles["in-progress"]}`}
                >
                  In Progress
                </span>
              </td>
              <td>Aug 3, 2025</td>
            </tr>
            <tr>
              <td>#CR-2050</td>
              <td>Porsche 911 T/R 2019</td>
              <td>Engine Diagnostics</td>
              <td>
                <span className={`${styles["status"]} ${styles["awaiting"]}`}>
                  Awaiting Parts
                </span>
              </td>
              <td>Aug 5, 2025</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className={`${styles.section} ${styles.mutable}`}>
        <h2>Repair History</h2>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Car</th>
              <th>Service</th>
              <th>Status</th>
              <th>Completion Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#CR-2049</td>
              <td>Honda Civic 2021</td>
              <td>Oil Change</td>
              <td>
                <span className={`${styles["status"]} ${styles["completed"]}`}>
                  Completed
                </span>
              </td>
              <td>Jul 29, 2025</td>
            </tr>
            <tr>
              <td>#CR-2048</td>
              <td>VW ID3</td>
              <td>Tire Replacement</td>
              <td>
                <span className={`${styles["status"]} ${styles["completed"]}`}>
                  Completed
                </span>
              </td>
              <td>Jul 10, 2025</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className={`${styles.section} ${styles.mutable}`}>
        <h2>Pending Invoices</h2>
        <table>
          <thead>
            <tr>
              <th>Invoice #</th>
              <th>Order ID</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Due Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#INV-1022</td>
              <td>#CR-2051</td>
              <td>$450</td>
              <td>
                <span className={`${styles["status"]} ${styles["overdue"]}`}>
                  Overdue
                </span>
              </td>
              <td>Jul 28, 2025</td>
            </tr>
            <tr>
              <td>#INV-1021</td>
              <td>#CR-2050</td>
              <td>$300</td>
              <td>
                <span className={`${styles["status"]} ${styles["awaiting"]}`}>
                  Pending
                </span>
              </td>
              <td>Aug 5, 2025</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
