import styles from "./UserDevice.module.css";
import { useEffect, useState } from "react";
import { onDbValueChange } from "../../hooks/useFirebase.js";
import CarErrorLabel from "../../components/CarErrorLabel.jsx";

export default function NotificationTop() {
  const [shopMessage, setShopMessage] = useState("");
  const [customEvent, setCustomEvent] = useState("");

  useEffect(() => {
    const updateShopMessage = onDbValueChange("shopMessage", setShopMessage);
    return () => updateShopMessage();
  }, []);

  useEffect(() => {
    const updateCustomEvent = onDbValueChange("repair_type", setCustomEvent);
    return () => updateCustomEvent();
  }, []);

  return (
    <>
      {(customEvent || shopMessage !== "") && (
        <div className={styles["notification-top"]}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21.3981 15.9407L14.2409 3.54541C13.2418 1.8182 10.7526 1.8182 9.75914 3.54541L2.60191 15.9407C1.60284 17.6679 2.85027 19.8241 4.84278 19.8241H19.1572C21.1497 19.8241 22.3972 17.6679 21.3981 15.9407V15.9407Z"
              stroke="#C98218"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.9845 16.5437C12.4133 16.5437 12.761 16.196 12.761 15.7672C12.761 15.3384 12.4133 14.9907 11.9845 14.9907C11.5556 14.9907 11.208 15.3384 11.208 15.7672C11.208 16.196 11.5556 16.5437 11.9845 16.5437Z"
              fill="#C98218"
            />
            <path
              d="M11.9995 13.1987L11.9995 8.59131"
              stroke="#C98218"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {customEvent && (
            <div>
              <label>Maintenance Alert:</label>{" "}
              <CarErrorLabel errorState={customEvent} />
            </div>
          )}
          {!customEvent && shopMessage !== "" && <div>Shop Message</div>}
        </div>
      )}
    </>
  );
}
