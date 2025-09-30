import styles from "./RepairShop.module.css";
import {useState, useEffect} from "react";

export default function MuteButton() {
    const [isMute, setIsMute] = useState(false);

    useEffect(() => {
        if (isMute) {
            document.body.classList.add(styles.mute);
        } else {
            document.body.classList.remove(styles.mute);
        }
        return () => {
            document.body.classList.remove(styles.mute);
        };
    }, [isMute]);

    return (
        <div>
            <button className={styles.muteBtn} onClick={()=>setIsMute(!isMute)}>{!isMute? 'Mute Ui': 'Un Mute'}</button>
        </div>
    );
}
