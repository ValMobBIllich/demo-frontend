import { useState, useEffect } from "react";
import { onDbValueChange, onDbConversationsChange } from "../hooks/useFirebase";

import styles from "./RepairShop/RepairShop.module.css";
import ShopSidebar from "./RepairShop/ShopSidebar";
import DummyContent from "./RepairShop/DummyContent";
import ConversationHistory from "./RepairShop/ConversationHistory";
import StateSection from "./RepairShop/StateSection";

export default function RepairShop() {
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    const conversationsChange = onDbConversationsChange(setChatHistory);
    return () => conversationsChange();
  }, []);

  return (
    <div className={styles["shop-wrapper"]}>
      <header>
        <h1>Repair Shop</h1>
      </header>
      <main>
        <ShopSidebar />
        <div className={styles.content}>
          <div className={styles.header}>
            <h2>Dashboard</h2>
          </div>

          <div className={styles["profile-card"]}>
            <img src="/ai-show-case/id-3.webp" alt="Customer Photo" />
            <div className={styles["profile-details"]}>
              <h2>John Doe</h2>
              <p>Email: john.doe@example.com</p>
              <p>Phone: (555) 123-4567</p>
              <p>Registered Cars: VW ID3 (WOB-VW-12E)</p>
            </div>
            <div className={styles.stats}>
              <div className={styles["stat-card"]}>
                <h3>Voice calls</h3>
                <p>14</p>
              </div>
              <div className={styles["stat-card"]}>
                <h3>Completed Service checks</h3>
                <p>7</p>
              </div>
              <div className={styles["stat-card"]}>
                <h3>Active Cases</h3>
                <p>1</p>
              </div>
              <div className={styles["stat-card"]}>
                <h3>Pending Invoices</h3>
                <p>$9,999</p>
              </div>
            </div>
          </div>

          <StateSection />

          <ConversationHistory history={chatHistory} />

          <div className={`${styles.section} ${styles.mutable}`}>
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Service</th>
                  <th>Status</th>
                  <th>Estimated Completion</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#CR-2051</td>
                  <td>Battery Replacement</td>
                  <td>
                    <span className="status in-progress" id="order-status">
                      In Progress
                    </span>
                  </td>
                  <td>Aug 3, 2025</td>
                </tr>
              </tbody>
            </table>
          </div>

          <DummyContent />
        </div>
      </main>
    </div>
  );
}
