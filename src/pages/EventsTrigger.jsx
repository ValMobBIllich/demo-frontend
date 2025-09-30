import {useState, useEffect} from 'react';
import { onDbValueChange, setDbValue} from '../hooks/useFirebase';
import styles from './EventsTrigger/EventsTrigger.module.css';

export default function EventsTrigger() {
    const [customEvent, setCustomEvent] = useState('');

    useEffect(() => {
        const updateCustomEvent = onDbValueChange('repair_type', setCustomEvent);
        return ()=> updateCustomEvent();
    }, []);

    const handleCustomMessage = (e) => {
        const value = e.target.value;
        setDbValue('repair_type', value); // write to Firebase
    };

    const handleEvent = (event) => {
        setDbValue('repair_type', event); // write to Firebase
    };

    const handleResetEvent = () => {
        setDbValue('repair_type', '');
        setDbValue('date', '');
        setDbValue('shopMessage', '');
        setDbValue('callState', false);
        setDbValue('chatState', false);
        setDbValue('pickUpLocation', '');
        setDbValue('notes', '');
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.heading}>🚀 Events Trigger</h1>
            <p>Shared customEvent: {customEvent}</p>
            <hr/>
            <div className={styles.buttonGroup}>
                <button className={`${styles.button} ${styles.grey}`} onClick={() => handleResetEvent()}>
                    Reset Show Case Data
                </button>
                <button className={`${styles.button} ${styles.red}`} onClick={() => handleEvent('engine-error')}>
                    🚗 Engine Failure
                </button>
                <button className={`${styles.button} ${styles.yellow}`} onClick={() => handleEvent('appointment_check_battery')}>
                    🔋 Battery Failure
                </button>
                <button className={`${styles.button} ${styles.blue}`} onClick={() => handleEvent('service-notification')}>
                    🛠️ Service Notification
                </button>
            </div>
            <hr/>
            <p>Call custom event</p>
            <input className={styles.input} value={customEvent} onChange={handleCustomMessage}/>
        </div>
    );
}
