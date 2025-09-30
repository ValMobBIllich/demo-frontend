import {useState} from 'react';
import './mic-button.css';

export default function MicButton({vibrate = false, onClick, className, connected}) {
    const [vibrating, setVibrating] = useState(false);

    const handleClick = () => {
        setVibrating(true);
        setTimeout(() => setVibrating(false), 200);

        if (onClick) onClick(); // stop after animation
    };

    return (
        <button
            onClick={handleClick}
            className={`micIcon ${className} ${connected ? 'connected' : ''}`}
        >
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M42.9434 26.1074C42.9434 34.3029 36.2783 40.968 28.0828 40.968C19.8873 40.968 13.2222 34.2976 13.2222 26.1074" stroke="#0E1313" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M27.9681 8.55566H27.9629C23.218 8.55566 19.3716 12.4021 19.3716 17.1469V26.1076C19.3716 30.8525 23.218 34.6989 27.9629 34.6989H27.9681C32.713 34.6989 36.5594 30.8525 36.5594 26.1076V17.1469C36.5594 12.4021 32.713 8.55566 27.9681 8.55566Z" stroke="#0E1313" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M28.2546 40.9683V47.95" stroke="#0E1313" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        </button>
    );
}
