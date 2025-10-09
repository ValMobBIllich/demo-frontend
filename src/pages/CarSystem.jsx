import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import {
  onDbValueChange,
  saveConversation,
  setDbValue,
} from "../hooks/useFirebase";

import { useVoiceAssistant } from "../hooks/useVoiceAssistant";

import MicButton from "../components/MicButton";
import RestartButton from "../components/RestartButton";
import MessageList from "../components/MessageList";
import OrderSummary from "../components/OrderSummary";
import ErrorState from "./CarSystem/ErrorState.jsx";
import styles from "./CarSystem/CarSystem.module.css";

async function requestMicrophonePermission() {
  try {
    await navigator.mediaDevices.getUserMedia({ audio: true });
    return true;
  } catch (error) {
    console.error("Microphone permission denied", error);
    return false;
  }
}

export default function CarSystem() {
  const [customEvent, setCustomEvent] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [callState, setCallState] = useState(false);
  const [pickUpTime, setPickUpTime] = useState("");
  const [pickUpLocation, setPickUpLocation] = useState("");
  const [crossSellProducts, setCrossSellProducts] = useState([]);
  const isTriggerEvent = customEvent !== "";

  const chatRef = useRef([]);
  useEffect(() => {
    chatRef.current = chatMessages;
  }, [chatMessages]);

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

  const isOrderReady = useMemo(() => {
    return pickUpTime !== "" && pickUpLocation !== "" && !callState;
  }, [pickUpTime, pickUpLocation, callState]);

  const hasSavedRef = useRef(false);

  const onAssistantConnect = useCallback(() => {
    console.log("Connected");
    setDbValue("callState", true);
    setCallState(true);
    hasSavedRef.current = false;
  }, []);

  const onAssistantDisconnect = useCallback(() => {
    setCallState(false);
    if (hasSavedRef.current) return;
    hasSavedRef.current = true;

    const chat = [...chatRef.current];
    if (chat.length > 0) {
      const dateTimeStr = new Date().toLocaleString("en-GB");
      saveConversation({
        time: dateTimeStr,
        reason: customEvent,
        conversation: chat,
      });
    }
    setDbValue("callState", false);
  }, [customEvent]);

  const onAssistantMessage = useCallback((message) => {
    // Handle any message that contains a text chunk.
    if (message.mime_type === "text/plain" && message.data) {
      setChatMessages((prev) => {
        // Find an existing AI message that hasn't been finalized yet.
        const currentMessage = prev.find(
          (m) => !m.isFinal && m.source === message.source,
        );
        if (currentMessage) {
          // Append to existing message
          return prev.map((m) =>
            m.id === currentMessage.id
              ? {
                  ...m,
                  message: m.message + message.data,
                  isFinal: false,
                  source: message.source,
                }
              : m,
          );
        } else {
          // Create new message
          return [
            ...prev,
            {
              id: Date.now(),
              source: message.source,
              message: message.data,
              isFinal: false,
            },
          ];
        }
      });
    } else if (message.mime_type === "application/json" && message.data) {
      // Handle special events, that come via the JSON content

      console.log(message);

      if (
        message.data.conversation_status &&
        message.data.conversation_status === "ended"
      ) {
        console.log("End the call!");
        stopConversation();
      } else if (
        message.data.cross_sell_products &&
        message.data.cross_sell_products.length > 0
      ) {
        setCrossSellProducts(message.data.cross_sell_products);
      }
    }
    if (message.turn_complete) {
      // Handle any message that signals a turn is complete.
      setChatMessages((prev) =>
        // Find any message that is still marked as not final and finalize it.
        prev.map((msg) => (!msg.isFinal ? { ...msg, isFinal: true } : msg)),
      );
    }
  }, []);

  const assistant = useVoiceAssistant({
    onConnect: onAssistantConnect,
    onDisconnect: onAssistantDisconnect,
    onMessage: onAssistantMessage,
    onError: (error) => console.error("Error:", error),
  });

  const startConversation = useCallback(async () => {
    try {
      const hasPermission = await requestMicrophonePermission();
      if (!hasPermission) {
        alert("No permission");
        return;
      }

      await assistant.startSession({ is_audio: true, errorState: customEvent });
    } catch (error) {
      console.error("Failed to start conversation:", error);
    }
  }, [assistant, customEvent]);

  const stopConversation = useCallback(async () => {
    assistant.endSession();
  }, [assistant]);

  return (
    <div className={styles["car-system"]}>
      <div
        className={`${styles.panel} ${isTriggerEvent || callState ? styles.active : ""}`}
      >
        <div className={styles["device-content"]}>
          <div className={styles.map}>
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/map-black.webp"
              width="1280"
              height="720"
            >
              <source src="/map-720.webm" type="video/webm" />
              <source src="/map-720.mp4" type="video/mp4" />
            </video>
            <RestartButton />
          </div>
          <div className={styles.directCall}>
            <MicButton
              className={`${styles.button} ${assistant.isSpeaking && callState ? styles.speaking : ""}`}
              connected={assistant.status === "connected"}
              onClick={
                assistant.status === "disconnected"
                  ? startConversation
                  : stopConversation
              }
            />
          </div>

          {!isOrderReady ? (
            <div className={styles["app-content"]}>
              <div className={styles["app-content-bubble"]}>
                {assistant.status === "disconnected" &&
                  chatMessages.length === 0 &&
                  isTriggerEvent && <ErrorState errorState={customEvent} />}
                <MessageList chatMessages={chatMessages} />
              </div>
              <MicButton
                style={{ marginBottom: "-50px" }}
                className={`${styles.button} ${assistant.isSpeaking && callState ? styles.speaking : ""}`}
                connected={assistant.status === "connected"}
                onClick={
                  assistant.status === "disconnected"
                    ? startConversation
                    : stopConversation
                }
              />
            </div>
          ) : (
            <div className={`${styles["app-content"]} ${styles.order}`}>
              <div className={styles["app-content-bubble"]}>
                <OrderSummary crossSellProducts={crossSellProducts} />
              </div>
            </div>
          )}
        </div>
        <img
          className={styles["car-system-bg"]}
          src="/aaos-on-pixel.webp"
          alt="Screen"
        />
      </div>
    </div>
  );
}
