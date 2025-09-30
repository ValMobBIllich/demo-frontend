import { useState, useEffect, useRef, useMemo } from "react";
import { onDbValueChange, setDbValue } from "../../hooks/useFirebase";
import ProgressBar from "./ProgressBar";
import styles from "./RepairShop.module.css";

export default function StateSection() {
  const [customEvent, setCustomEvent] = useState("");
  const [repairNote, setRepairNote] = useState("");
  const [callState, setCallState] = useState(false);
  const activeConversationRef = useRef(false);
  const [pickUpTime, setPickUpTime] = useState("");
  const [pickUpLocation, setPickUpLocation] = useState("");
  const [disabled, setDisabled] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const intervalRef = useRef(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const updateCallState = onDbValueChange(
      "callState",
      (value) => {
        setCallState(value);
        activeConversationRef.current = value;
      },
      false,
    );
    return () => updateCallState();
  }, []);

  useEffect(() => {
    const updateChatState = onDbValueChange(
      "chatState",
      (value) => {
        activeConversationRef.current = value;
      },
      false,
    );
    return () => updateChatState();
  }, []);

  useEffect(() => {
    const updateCustomEvent = onDbValueChange("repair_type", setCustomEvent);
    return () => updateCustomEvent();
  }, []);

  useEffect(() => {
    const updateRepairNote = onDbValueChange("notes", setCustomEvent);
    return () => updateRepairNote();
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

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const resetCountdown = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const handleStepEvent = (stepIndex, stepMessage = "") => {
    // Clear any running countdown before next step
    if (stepIndex > 1) resetCountdown();

    setStep(stepIndex);

    if (stepMessage !== "") {
      setDbValue("shopMessage", stepMessage);
    }
  };

  const handleInitialClick = (event = "appointment_check_battery") => {
    if (disabled) {
      // Toggle button
      setDisabled(false);
      setDbValue("repair_type", "");
      handleStepEvent(0);
      return;
    }

    // Clear any running countdown before starting a new one
    resetCountdown();

    setDisabled(true);
    setDbValue("repair_type", event);
    setDbValue("shopMessage", "");
    setCountdown(15);

    intervalRef.current = setInterval(() => {
      setCountdown((prev) => {
        console.log(prev, callState, activeConversationRef.current);
        if (prev <= 1 || activeConversationRef.current === true) {
          console.log("stop Countdown");
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          setDisabled(false);
          if (activeConversationRef.current !== true)
            setDbValue("repair_type", "");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className={styles.section}>
      <h2>AI Detected Repair Case</h2>
      <div className={styles.top}>
        <div className={styles.side}>
          <p>
            <strong>Vehicle:</strong> VW ID3 (WOB-VW-12E)
          </p>
          {repairNote !== "" && (
            <p>
              <strong>Detected Problem:</strong>
              {repairNote}
            </p>
          )}
        </div>
        <div className={styles.side}>
          <p className={styles.event}>
            <strong>System message:</strong>{" "}
            {customEvent.length ? customEvent : "None"}
          </p>
          {!!callState && (
            <p>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="red"
                style={{ verticalAlign: "middle", marginRight: "6px" }}
              >
                <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.2.48 2.53.73 3.88.73a1 1 0 011 1v3.5a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.35.25 2.68.73 3.88.16.38.07.82-.21 1.11l-2.4 2.4z" />
              </svg>
              <span style={{ color: "red", fontWeight: "bold" }}>
                Call is Active!!!
              </span>
            </p>
          )}
          {pickUpTime !== "" && (
            <p className={styles.event}>
              <strong>Pick up Time:</strong> {pickUpTime}
            </p>
          )}
          {pickUpLocation !== "" && (
            <p className={styles.event}>
              <strong>Pick up Location:</strong> {pickUpLocation}
            </p>
          )}
        </div>
      </div>
      <ProgressBar currentStep={step} activeStep={!!callState ? 1 : 0} />
      <div className={styles.actions}>
        <button
          className={styles.inial}
          onClick={() => {
            handleInitialClick("appointment_check_battery");
            handleStepEvent(1);
          }}
        >
          {disabled ? `Wait ${countdown}s` : "Notify User"}
        </button>
        <button
          className={styles.primary}
          onClick={() => handleStepEvent(2, "message_lock")}
        >
          🔐 Request Unlock
        </button>
        <button onClick={() => handleStepEvent(2, "message_unlock")}>
          Unlock
        </button>
        <button onClick={() => handleStepEvent(2, "message_pickedup")}>
          Start Vehicle Pickup
        </button>
        <button onClick={() => handleStepEvent(3, "message_repaired")}>
          Confirm Repair
        </button>
        <button onClick={() => handleStepEvent(4, "message_delivered")}>
          Confirm Delivery
        </button>
      </div>
    </div>
  );
}
