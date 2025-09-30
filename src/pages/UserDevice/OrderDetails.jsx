import styles from './UserDevice.module.css';

export default function OrderDetails() {
    return (
        <div>
            <h2>Service & Repair Report</h2>
                <div className={styles.group}>
                        <h3>1. Identified Issue</h3>
                        The vehicle was brought in for service with two primary symptoms:
                        <ul>
                                <li>An unusually rapid rate of battery discharge, even under normal driving conditions.</li>
                                <li>The high-voltage battery system was overheating, frequently triggering warning
                                messages on the
                                dashboard and limiting vehicle performance.</li></ul>
                </div>
                <div className={styles.group}>
                        <h3>2. Diagnostic Analysis</h3>
                        Our technicians conducted a thorough diagnostic procedure to identify the root cause of the
                        issue.

                        <ul>
                                <li>A comprehensive battery health check was performed. The analysis showed a critical voltage
                                        imbalance and
                                        higher internal resistance in one of the battery modules, identified as Module 7B.</li>
                                <li>This faulty module was unable to hold a proper charge and was generating excessive heat during
                                        both
                                        charging and discharging cycles, which in turn caused the entire pack's thermal management
                                        system to work
                                        overtime and eventually fail to keep temperatures within the nominal range.</li>
                        </ul>
                </div>
                <div className={styles.group}>
                        <h3>3. Corrective Actions Performed</h3>
                        <p>To rectify the fault, the following procedures were carried out in accordance with manufacturer specifications:</p>
                        <ul>
                                <li>The high-voltage battery system was safely de-energized and removed from the vehicle.</li>
                                <li>The battery pack was opened, and the identified faulty module 7B was carefully disconnected and removed.</li>
                                <li>A new, OEM-certified battery module was installed and integrated into the pack.</li>
                                <li>The battery pack was reassembled, and all connections were torqued to the correct specifications.</li>
                                <li>The Battery Management System (BMS) was recalibrated to recognize the new module and ensure balanced cell performance across the entire pack.</li>
                                <li>The vehicle's battery cooling system was inspected, refilled, and bled to ensure proper function.</li>
                                <li>After the repair, the vehicle underwent extensive testing to confirm the resolution of the issue.</li>
                        </ul></div>
                <div className={styles.group}>
                        <h3>4. Final Status</h3>
                        The root cause of the rapid discharge and overheating has been successfully identified and
                        rectified by
                        replacing a faulty battery module. The vehicle’s high-voltage battery system is now operating
                        safely and
                        efficiently, meeting all manufacturer performance standards. The vehicle is ready for pick
                        up.</div>
        </div>
    )
}