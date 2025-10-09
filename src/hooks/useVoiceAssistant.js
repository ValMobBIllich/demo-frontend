import { useState, useEffect, useRef, useCallback } from "react";
import { startAudioPlayerWorklet } from "./helper/audio-player";
import {
  startAudioRecorderWorklet,
  stopMicrophone,
} from "./helper/audio-recorder";
import { setDbValue } from "./useFirebase";

// Helper function to convert ArrayBuffer to Base64
function arrayBufferToBase64(buffer) {
  let binary = "";
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
}

// Helper function to decode Base64 to ArrayBuffer
function base64ToArrayBuffer(base64) {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

export const useVoiceAssistant = ({
  onConnect,
  onDisconnect,
  onMessage,
  onError,
}) => {
  const [status, setStatus] = useState("disconnected");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState([]);

  // Refs to hold non-state values that persist across renders
  const eventSourceRef = useRef(null);
  const audioPlayerNodeRef = useRef(null);
  const audioRecorderNodeRef = useRef(null);
  const micStreamRef = useRef(null);
  const audioBufferRef = useRef([]);
  const bufferTimerRef = useRef(null);
  const currentMessageIdRef = useRef(null);
  const sessionIdRef = useRef(Math.random().toString().substring(10));

  const baseUrl = "https://ai-assistant-1013306466034.europe-west3.run.app"; // todo change to new url
  const sendUrl = baseUrl + "/send/" + sessionIdRef.current;
  const eventsUrl = baseUrl + "/events/" + sessionIdRef.current;

  // Function to send messages (both text and audio) to the server
  const sendMessage = useCallback(
    async (message) => {
      try {
        const response = await fetch(sendUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(message),
        });
        if (!response.ok) {
          console.error("Failed to send message:", response.statusText);
        }
      } catch (error) {
        console.error("Error sending message:", error);
      }
    },
    [sendUrl],
  );

  // Handles buffering and sending of recorded audio
  const sendBufferedAudio = useCallback(() => {
    if (audioBufferRef.current.length === 0) return;

    let totalLength = 0;
    for (const chunk of audioBufferRef.current) {
      totalLength += chunk.length;
    }

    const combinedBuffer = new Uint8Array(totalLength);
    let offset = 0;
    for (const chunk of audioBufferRef.current) {
      combinedBuffer.set(chunk, offset);
      offset += chunk.length;
    }

    sendMessage({
      mime_type: "audio/pcm",
      data: arrayBufferToBase64(combinedBuffer.buffer),
    });

    audioBufferRef.current = [];
  }, [sendMessage]);

  // The handler for incoming audio data from the recorder worklet
  const audioRecorderHandler = useCallback(
    (pcmData) => {
      audioBufferRef.current.push(new Uint8Array(pcmData));
      if (!bufferTimerRef.current) {
        bufferTimerRef.current = setInterval(sendBufferedAudio, 200);
      }
    },
    [sendBufferedAudio],
  );

  // Main function to start a session
  const startSession = useCallback(
    async (options) => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
      }
      setStatus("connecting");

      // --- Start Audio Worklets ---
      try {
        // Player
        const [playerNode] = await startAudioPlayerWorklet();
        audioPlayerNodeRef.current = playerNode;

        // Recorder
        const [recorderNode, , stream] =
          await startAudioRecorderWorklet(audioRecorderHandler);
        audioRecorderNodeRef.current = recorderNode;
        micStreamRef.current = stream;
      } catch (err) {
        console.error("Failed to start audio worklets:", err);
        if (onError) onError(err);
        setStatus("disconnected");
        return;
      }

      setDbValue("currentSessionId", sessionIdRef.current);

      // --- Connect to SSE ---
      const sseUrlWithParams = `${eventsUrl}?is_audio=${options.is_audio}`;
      const eventSource = new EventSource(sseUrlWithParams);
      eventSourceRef.current = eventSource;

      let initMessage =
        "Hi, give a short introduction of yourself and how you can help me.";

      if (options.errorState === "appointment_check_battery") {
        initMessage =
          "Hi, this is the Predictive Maintenance service. Please inform the driver about a battery issue and suggest a battery check appointment.";
      }

      await sendMessage({
        mime_type: "text/plain",
        data: initMessage,
      });

      eventSource.onopen = () => {
        setStatus("connected");
        if (onConnect) onConnect();
      };

      eventSource.onerror = (event) => {
        console.log("SSE connection error or closed.");
        if (eventSource.readyState === EventSource.CLOSED) {
          // Connection was closed, likely intentionally.
        } else {
          if (onError) onError(event);
        }
        endSession(); // Clean up on error
      };

      eventSource.onmessage = (event) => {
        const serverMessage = JSON.parse(event.data);

        if (serverMessage.mime_type === "text/plain") {
          serverMessage.data = serverMessage.data.replace("<noise>", "");
        }

        if (onMessage) onMessage(serverMessage);

        // Text message handling
        if (serverMessage.mime_type === "text/plain") {
          setMessages((prev) => {
            if (currentMessageIdRef.current == null) {
              currentMessageIdRef.current = Math.random()
                .toString(36)
                .substring(7);
              return [
                ...prev,
                {
                  id: currentMessageIdRef.current,
                  source: serverMessage.source,
                  message: serverMessage.data,
                },
              ];
            } else {
              return prev.map((msg) =>
                msg.id === currentMessageIdRef.current
                  ? { ...msg, message: msg.message + serverMessage.data }
                  : msg,
              );
            }
          });
        }

        // Audio playback
        if (
          serverMessage.mime_type === "audio/pcm" &&
          audioPlayerNodeRef.current
        ) {
          setIsSpeaking(true);
          const audioData = base64ToArrayBuffer(serverMessage.data);
          audioPlayerNodeRef.current.port.postMessage(audioData);
        }

        // Turn completion logic
        if (serverMessage.turn_complete) {
          currentMessageIdRef.current = null;
          setIsSpeaking(false);
          return;
        }
      };
      // Interrupt logic
      /*
        if (serverMessage.interrupted) {
          if (audioPlayerNodeRef.current) {
            audioPlayerNodeRef.current.port.postMessage({
              command: "endOfAudio",
            });
          }
          setIsSpeaking(false);
          return;
        }*/
    },
    [
      audioRecorderHandler,
      eventsUrl,
      onConnect,
      onDisconnect,
      onError,
      onMessage,
    ],
  );

  // Main function to end a session
  const endSession = useCallback(() => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }

    // Stop audio recording and buffering
    if (bufferTimerRef.current) {
      clearInterval(bufferTimerRef.current);
      bufferTimerRef.current = null;
    }
    sendBufferedAudio(); // Send any remaining audio

    // Stop microphone
    if (micStreamRef.current) {
      stopMicrophone(micStreamRef.current);
      micStreamRef.current = null;
    }

    // Clean up audio nodes if necessary (optional, depends on desired lifecycle)
    if (audioPlayerNodeRef.current) audioPlayerNodeRef.current = null;
    if (audioRecorderNodeRef.current) audioRecorderNodeRef.current = null;

    setStatus("disconnected");
    setIsSpeaking(false);

    setDbValue("currentSessionId", null);

    if (onDisconnect) onDisconnect();
  }, [onDisconnect, sendBufferedAudio]);

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      endSession();
    };
  }, [endSession]);

  return {
    status,
    isSpeaking,
    messages,
    startSession,
    endSession,
  };
};
