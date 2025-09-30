import { useState, useEffect, useMemo } from "react";
import { onDbValueChange } from "../hooks/useFirebase";
import styles from "./UserDevice/UserDevice.module.css";
import MobileNotifications from "./UserDevice/MobileNotifications";
import NotificationTop from "./UserDevice/NotificationTop";
import MobileChat from "./UserDevice/MobileChat";
import ControlPanel from "./UserDevice/ControlPanel";
import SummaryMobile from "./UserDevice/SummaryMobile";

export default function UserDevice() {
  const [customEvent, setCustomEvent] = useState("");
  const [shopMessage, setShopMessage] = useState("");
  const [isChatVisible, setIsChatVisible] = useState(false);
  const [isDetails, setIsDetails] = useState(false);
  const [pickUpTime, setPickUpTime] = useState("");
  const [pickUpLocation, setPickUpLocation] = useState("");

  const isUiSimple = useMemo(() => {
    return !!!customEvent && !!!shopMessage && !isChatVisible;
  }, [customEvent, shopMessage, isChatVisible]);

  const isSummaryReady = useMemo(() => {
    return !!pickUpTime && !!pickUpLocation && !shopMessage && !isChatVisible;
  }, [pickUpTime, pickUpLocation, isChatVisible, shopMessage]);

  useEffect(() => {
    const updateShopMessage = onDbValueChange("shopMessage", setShopMessage);
    return () => updateShopMessage();
  }, []);
  useEffect(() => {
    const updateCustomEvent = onDbValueChange("repair_type", setCustomEvent);
    return () => updateCustomEvent();
  }, []);
  useEffect(() => {
    const updateTimeToPickUp = onDbValueChange("date", setPickUpTime);
    return () => updateTimeToPickUp();
  }, []);
  useEffect(() => {
    const updatePickUpLocation = onDbValueChange(
      "pickUpLocation",
      setPickUpLocation,
    );
    return () => updatePickUpLocation();
  }, []);

  return (
    <div>
      <div className={styles["device-frame"]}>
        {!isDetails ? (
          <div className={styles["device-header"]}>
            <img src="/ai-show-case/mobile/phone-top.webp" alt="Top" />
            <label>Your Vehicle</label>
          </div>
        ) : (
          <div></div>
        )}
        <div
          className={`
                    ${styles["device-content"]}
                    ${isUiSimple ? styles.simple : ""}
                    ${isChatVisible ? styles.active : ""}
                    ${isDetails ? styles.details : ""}`}
        >
          <div className={styles.car}>
            <img src="/ai-show-case/mobile/car.webp" alt="Car" />
            <div className={styles.number}>WOB-VW-12E</div>
          </div>
          <ControlPanel stepMessage={shopMessage} />
          <div className={styles["notification-wrapper"]}>
            <NotificationTop isDetails={isDetails} />

            {shopMessage === "" && customEvent === "" && (
              <div className={styles["notification-body"]}>
                <MobileChat
                  chatActiveState={setIsChatVisible}
                  isDetailsAvailable={false}
                />
              </div>
            )}

            {shopMessage !== "" && (
              <div className={styles["notification-body"]}>
                <MobileNotifications showDetails={setIsDetails} />
              </div>
            )}

            {shopMessage === "" && customEvent && (
              <div className={styles["notification-body"]}>
                {!isSummaryReady ? (
                  <MobileChat
                    chatActiveState={setIsChatVisible}
                    showDetails={setIsDetails}
                  />
                ) : (
                  <SummaryMobile time={pickUpTime} place={pickUpLocation} />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
