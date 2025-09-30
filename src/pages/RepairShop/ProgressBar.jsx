import React from "react";
import styles from "./RepairShop.module.css";

export default function ProgressBar({ currentStep = 1, activeStep= 0 }) {
    const steps = ["Initial Call", "Pickup", "Repair", "Delivery"];
    const progress = ((currentStep - 1) / (steps.length - 1)) * 100;

    return (
        <div className={styles["progress-container"]}>
            {/* Progress bar */}
            <div
                className={styles["progress-bar"]}
                style={{ width: `${progress}%` }}
            ></div>

            {/* Steps */}
            {steps.map((label, index) => (
                <div
                    key={index}
                    className={`${styles["progress-step"]} ${
                        index < currentStep ? styles["current"] : ""
                    } ${
                        index === activeStep-1 ? styles["active"] : ""
                    }`}
                >
                    {index + 1} <span>{label}</span>
                </div>
            ))}
        </div>
    );
}
