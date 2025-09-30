import styles from './UserDevice.module.css';
import {useEffect, useState} from "react";
import {onDbValueChange, setDbValue} from "../../hooks/useFirebase.js";
import OrderDetails from "./OrderDetails";

export default function MobileNotifications({showDetails = () => false}) {
    const [shopMessage, setShopMessage] = useState('');
    const [isDetails, setIsDetails] = useState(false);

    useEffect(() => {
        const updateShopMessage = onDbValueChange('shopMessage', setShopMessage);
        return () => updateShopMessage();
    }, []);

    const handleClickEvent = (stepMessage = '') => {
        setDbValue('shopMessage', stepMessage);
    };

    const handleDetailsEvent = () => {
        setIsDetails(!isDetails);
        showDetails(!isDetails);
    };

    return (
        <>
            {shopMessage !== '' &&
                <div className={styles.messages}>
                    {!isDetails && <div className={styles['notification-title']}>Maintenance Status</div>}
                    {shopMessage === 'message_lock' && <div>
                        <img src="/ai-show-case/svg/car-lock.svg" alt="Message Icon"/>
                        <div>Please approve the car unlock so our driver can pick it up.</div>
                        <div>
                            <button onClick={() => handleClickEvent('message_unlock')}>Approve</button>
                        </div>
                    </div>}
                    {shopMessage === 'message_unlock' && <div>
                        <img src="/ai-show-case/svg/car-lock.svg" alt="Message Icon"/>
                        <div>Thank you for unlocking your car. We will take take for fixing</div>
                    </div>}
                    {shopMessage === 'message_pickedup' && <div>
                        <img src="/ai-show-case/svg/picked-up.svg" alt="Message Icon"/>
                        <div>The vehicle was picked up by one of our drivers.</div>
                    </div>}
                    {shopMessage === 'message_repaired' && <div>
                        <img src="/ai-show-case/svg/car-fixed.svg" alt="Message Icon"/>
                        <div>The problem has been fixed.
                            <small>Your vehicle is currently being prepared for delivery.</small>
                        </div>
                    </div>}
                    {shopMessage === 'message_delivered' && <div className={styles.wrapper}>
                        {!isDetails ?

                        <div className={styles['notification-content']}>
                            <img src="/ai-show-case/svg/car-delivered.svg" alt="Message Icon"/>
                            <div>The vehicle has been delivered.</div>
                            <button onClick={() => handleDetailsEvent()}>
                                {!isDetails ? 'Details': 'Close Details'}
                            </button>
                        </div>
                        :
                        <div className={styles['notification-details']}>
                            <OrderDetails />
                            <button onClick={() => handleDetailsEvent()}>
                                {!isDetails ? 'Details': 'Close Details'}
                            </button>
                        </div>
                        }
                    </div>}
                </div>}
        </>
    );
}
