import styles from './UserDevice.module.css';
export default function SummaryMobile({time = '', place=''}) {
    return (
        <>
            <p>Please wait. Your car will be picked up on <strong>{time}</strong> from <strong>{place}</strong></p>

            <div className="summary-subtext">
                The repair will take about two days. You’ll receive detailed progress updates throughout the process.
            </div>
            <p>
                Expected cost for the service is <span className="summary-price">€1.750</span>
            </p>
        </>
    );
}
