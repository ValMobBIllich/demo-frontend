import styles from "./CarSystem.module.css";
import { useEffect, useState } from "react";
import { onDbValueChange } from "../../hooks/useFirebase.js";

export default function CarError({ errorState = "" }) {
  const [customEvent, setCustomEvent] = useState("");

  useEffect(() => {
    const updateCustomEvent = onDbValueChange("repair_type", setCustomEvent);
    return () => updateCustomEvent();
  }, []);

  return (
    <div className={styles["error-state"]}>
      <div className={styles["error-header"]}>
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="64" height="64" rx="8" fill="#C98218" />
          <path
            d="M50.7962 39.8814L36.4817 15.0908C34.4836 11.6364 29.5051 11.6364 27.5183 15.0908L13.2038 39.8814C11.2057 43.3358 13.7005 47.6482 17.6856 47.6482H46.3144C50.2995 47.6482 52.7943 43.3358 50.7962 39.8814V39.8814Z"
            stroke="#E9E9E9"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M31.9694 41.0873C32.8271 41.0873 33.5224 40.392 33.5224 39.5344C33.5224 38.6767 32.8271 37.9814 31.9694 37.9814C31.1118 37.9814 30.4165 38.6767 30.4165 39.5344C30.4165 40.392 31.1118 41.0873 31.9694 41.0873Z"
            fill="#E9E9E9"
          />
          <path
            d="M31.9995 34.398L31.9995 25.1831"
            stroke="#E9E9E9"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Maintenance Recommendation</span>
      </div>

      {errorState === "engine-error" && (
        <img src="/svg/engine-new.svg" alt="Error Icon" />
      )}
      {errorState === "appointment_check_battery" && (
        <img src="/svg/battery-new.svg" alt="Error Icon" />
      )}
      {errorState === "service-notification" && (
        <img src="/svg/service-new.svg" alt="Error Icon" />
      )}
      {errorState === "engine-error" && <b>Critical Engine error</b>}
      {errorState === "appointment_check_battery" && (
        <b>Your EV's Battery is behaving unusually</b>
      )}
      {errorState === "service-notification" && <b>Service checkup</b>}

      <div className={styles["error-footer"]}>Tap here for more details</div>
    </div>
  );
}
