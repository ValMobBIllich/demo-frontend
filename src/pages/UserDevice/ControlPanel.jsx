import styles from "./UserDevice.module.css";
export default function ControlPanel({ stepMessage = 0 }) {
  return (
    <div className={styles.controls}>
      {stepMessage === "" || stepMessage === "message_lock" ? (
        <img src="/mobile/app-panel.webp" alt="Controls" />
      ) : (
        <>
          {(stepMessage === "message_unlock" ||
            stepMessage === "message_pickedup") && (
            <img src="/mobile/app-panel-unlocked.webp" alt="Controls" />
          )}
          {stepMessage === "message_repaired" && (
            <img src="/mobile/app-panel-fixed.webp" alt="Controls" />
          )}
          {stepMessage === "message_delivered" && (
            <img src="/mobile/app-panel-delivered.webp" alt="Controls" />
          )}
        </>
      )}
    </div>
  );
}
