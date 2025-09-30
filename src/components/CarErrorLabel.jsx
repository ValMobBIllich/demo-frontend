
export default function CarErrorLabel({errorState=''}) {
    return (
        <>
            {errorState === 'engine-error' && <span>Critical Engine error</span>}
            {errorState === 'appointment_check_battery' && <span>Battery performance</span>}
            {errorState === 'service-notification' && <span>Service checkup</span>}
        </>
    );
}
