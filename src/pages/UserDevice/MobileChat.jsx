import {useState, useEffect, useCallback} from 'react';
import { onDbValueChange, setDbValue} from '../../hooks/useFirebase';
import {useConversation} from "@elevenlabs/react";
import MessageList from '../../components/MessageList';
import styles from './UserDevice.module.css';

export default function UserDevice({
       chatActiveState,
       isDetailsAvailable = true,
       showDetails
    }) {
    const [customEvent, setCustomEvent] = useState('');
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [sessionStarted, setSessionStarted] = useState(false);
    const [isDetailsVisible, setIsDetailsVisible] = useState(false);

    useEffect(() => {
        const updateCustomEvent = onDbValueChange('repair_type', setCustomEvent);
        return ()=> updateCustomEvent();
    }, []);

    const conversation = useConversation({
        textOnly: true,
        onMessage: (msg) => {
            if (msg?.message && msg?.source) {
                setMessages((prev) => [...prev, { from: msg.source, text: msg.message }]);
            }
        },
        onError: (err) => console.error("Conversation error:", err),
        onConnect: () => console.log("Connected to ElevenLabs AI"),
        onDisconnect: () => console.log("Disconnected from ElevenLabs AI"),
    });

    const handleStart = async () => {
        try {
            await conversation.startSession({
                //agentId: "agent_01k0c7y5crevfavth6r32yg5nd", // Viktor
                agentId: "agent_6601k35q6zhafwnvawshkk20s9tw", // Laurin
                connectionType: "websocket",
            });
            setSessionStarted(true);
            setDbValue('chatState', true);
            chatActiveState(true);
        } catch (err) {
            console.error("Failed to start session", err);
        }
    };

    const handleSendOnly = () => {
        if (!inputValue.trim() || !sessionStarted) return;
        setMessages((prev) => [...prev, { from: "user", text: inputValue }]);
        conversation.sendUserMessage(inputValue);
        setInputValue("");
    };

    const handleStop = async () => {
        try {
            await conversation.endSession();
        } catch (err) {
            console.error("Error ending session", err);
        }
        setSessionStarted(false);
        setDbValue('chatState', false);
        // chatActiveState(false);
    };

    const handleClose = async () => {
        setMessages([])
        chatActiveState(false);
    };

    const handleDetailsEvent = () => {
        setIsDetailsVisible(!isDetailsVisible);
        if (typeof showDetails === 'function') {
            showDetails(!isDetailsVisible);
        } else {
            console.log('Error in function');
        }
    };

    return (
        <div className={styles.chatContainer}>
            {messages.length !== 0 &&
                <>

                    <MessageList
                        chatMessages={messages.map((item)=>{
                            return {source: item.from, message: item.text};
                        })}
                        className = {styles.chatBox}/>

                    {sessionStarted && (
                        <>
                            <div className={styles.inputArea}>
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => {
                                        setInputValue(e.target.value);
                                        conversation.sendUserActivity();
                                    }}
                                    className={styles.chatInput}
                                    placeholder="Type your message..."
                                />
                                <button onClick={handleSendOnly} className={styles.sendButton}>
                                    <svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 122.56 122.88"><path d="M2.33,44.58,117.33.37a3.63,3.63,0,0,1,5,4.56l-44,115.61h0a3.63,3.63,0,0,1-6.67.28L53.93,84.14,89.12,33.77,38.85,68.86,2.06,51.24a3.63,3.63,0,0,1,.27-6.66Z"/></svg>
                                </button>
                            </div>

                            <button onClick={handleStop} className={styles.stopButton}>
                                Stop
                            </button>
                        </>
                    )}

                    {(messages.length !== 0 && !sessionStarted) && (
                        <button onClick={handleClose} className={styles.stopButton}>
                            Close Chat
                        </button>
                    )}
                </>
            }
            {messages.length === 0 &&
                <>
                    {!isDetailsVisible &&
                        <>
                            <p> Start Conversation</p>
                            <button className={styles.startButton} onClick={handleStart}>
                                <svg version="1.1" id="Layer_1" x="0px" y="0px" viewBox="0 0 115.98 122.88">
                                    <g>
                                        <path
                                            d="M17.2,0h59.47c4.73,0,9.03,1.93,12.15,5.05c3.12,3.12,5.05,7.42,5.05,12.15v38.36c0,4.73-1.93,9.03-5.05,12.15 c-3.12,3.12-7.42,5.05-12.15,5.05H46.93L20.81,95.21c-1.21,1.04-3.04,0.9-4.08-0.32c-0.51-0.6-0.74-1.34-0.69-2.07l1.39-20.07H17.2 c-4.73,0-9.03-1.93-12.15-5.05C1.93,64.59,0,60.29,0,55.56V17.2c0-4.73,1.93-9.03,5.05-12.15C8.16,1.93,12.46,0,17.2,0L17.2,0z M102.31,27.98c3.37,0.65,6.39,2.31,8.73,4.65c3.05,3.05,4.95,7.26,4.95,11.9v38.36c0,4.64-1.89,8.85-4.95,11.9 c-3.05,3.05-7.26,4.95-11.9,4.95h-0.61l1.42,20.44l0,0c0.04,0.64-0.15,1.3-0.6,1.82c-0.91,1.07-2.52,1.19-3.58,0.28l-26.22-23.2 H35.01l17.01-17.3h36.04c7.86,0,14.3-6.43,14.3-14.3V29.11C102.35,28.73,102.34,28.35,102.31,27.98L102.31,27.98z M25.68,43.68 c-1.6,0-2.9-1.3-2.9-2.9c0-1.6,1.3-2.9,2.9-2.9h30.35c1.6,0,2.9,1.3,2.9,2.9c0,1.6-1.3,2.9-2.9,2.9H25.68L25.68,43.68z M25.68,29.32c-1.6,0-2.9-1.3-2.9-2.9c0-1.6,1.3-2.9,2.9-2.9H68.7c1.6,0,2.9,1.3,2.9,2.9c0,1.6-1.3,2.9-2.9,2.9H25.68L25.68,29.32z M76.66,5.8H17.2c-3.13,0-5.98,1.28-8.05,3.35C7.08,11.22,5.8,14.06,5.8,17.2v38.36c0,3.13,1.28,5.98,3.35,8.05 c2.07,2.07,4.92,3.35,8.05,3.35h3.34v0.01l0.19,0.01c1.59,0.11,2.8,1.49,2.69,3.08l-1.13,16.26L43.83,67.8 c0.52-0.52,1.24-0.84,2.04-0.84h30.79c3.13,0,5.98-1.28,8.05-3.35c2.07-2.07,3.35-4.92,3.35-8.05V17.2c0-3.13-1.28-5.98-3.35-8.05 C82.65,7.08,79.8,5.8,76.66,5.8L76.66,5.8z"/>
                                    </g>
                                </svg>
                            </button>
                        </>
                    }
                    {isDetailsAvailable &&
                        <>
                            {isDetailsVisible &&
                                <div>
                                    Your EV's Battery is behaving unusually. That require urgent diagnostic and repair.
                                    <p>
                                        <small>Please contact us to plan your car check up.</small>
                                    </p>
                                </div>
                            }
                            <button className={styles.detailsButton} onClick={() => handleDetailsEvent()}>
                                {!isDetailsVisible ? 'Details': 'Close Details'}
                            </button>
                        </>
                    }
                </>
            }
        </div>
    );
}
