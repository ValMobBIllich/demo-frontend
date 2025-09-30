import "./order-summary.css";
import styles from "../pages/CarSystem/CarSystem.module.css";
import { useEffect, useMemo, useState } from "react";
import { onDbValueChange } from "../hooks/useFirebase";

export default function OrderSummary({ crossSellProducts = [] }) {
  const [customEvent, setCustomEvent] = useState("");
  const [pickUpTime, setPickUpTime] = useState("");
  const [pickUpDate, setPickUpDate] = useState("");
  const [pickUpLocation, setPickUpLocation] = useState("");
  const [appointmentPrice, setAppointmentPrice] = useState(0);

  useEffect(() => {
    const updateCustomEvent = onDbValueChange("repair_type", setCustomEvent);
    return () => updateCustomEvent();
  }, []);

  useEffect(() => {
    const updateTimeToPickUp = onDbValueChange("time", setPickUpTime);
    return () => updateTimeToPickUp();
  }, []);

  useEffect(() => {
    const updateTimeToPickUp = onDbValueChange("date", setPickUpDate);
    return () => updateTimeToPickUp();
  }, []);

  useEffect(() => {
    const updatePickUpLocation = onDbValueChange("pickUpLocation", setPickUpLocation);
    return () => updatePickUpLocation();
  }, []);

  useEffect(() => {
    const updateAppointmentPrice = onDbValueChange("appointmentPrice", setAppointmentPrice);
    return () => updateAppointmentPrice();
  }, []);

  const parseCurrency = (value) => {
    if (typeof value === "number") return value;
    if (typeof value !== "string") return 0;
    // Removes currency symbols, thousand separators, and replaces decimal comma with a dot.
    const numberString = value.replace(/[€\s]/g, "").replace(/\./g, "").replace(",", ".");
    const parsed = parseFloat(numberString);
    return isNaN(parsed) ? 0 : parsed;
  };

  const totalCost = useMemo(() => {
    const mainServiceCost = parseCurrency(appointmentPrice);
    const extrasCost = crossSellProducts.reduce((total, product) => {
      return total + parseCurrency(product.cost);
    }, 0);

    return mainServiceCost + extrasCost;
  }, [appointmentPrice, crossSellProducts]);

  const currencyFormat = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  });

  // Format the total for display
  const formattedTotalCost = currencyFormat.format(totalCost);

  const formatProductName = (name) => {
    return name
      .replace(/_/g, " ")
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <section className={`summary ${styles.summary}`} aria-labelledby="order-summary-title">
      <header className="summary-header">
        <span>Order overview at SDV Munich Repair Shop:</span>
        <span className="summary-header-subinfo">Ingolstädter Str. 28, 80807 München, Germany</span>
      </header>

      <div className="summary-details">
        {pickUpTime !== "" && (
          <div className="summary-details-item">
            <strong>Appointment time: </strong>
            <span>
              {pickUpDate}, {pickUpTime}
            </span>
          </div>
        )}
        {pickUpLocation !== "" && (
          <div className="summary-details-item">
            <strong>Pick-up Location:</strong> <span>{pickUpLocation}</span>
          </div>
        )}
        {appointmentPrice !== "" && (
          <div className="summary-details-item">
            <strong>Expected price:</strong> <span>{currencyFormat.format(appointmentPrice)}</span>
          </div>
        )}
        <div className="summary-subtext summary-details-item">
          The repair will take about two days. You’ll receive detailed progress updates throughout
          the process.
        </div>
      </div>

      {crossSellProducts.length > 0 ? (
        <div className="summary-extras">
          <h3 className="summary-extras-title">Booked extra services</h3>
          <ul className="summary-extras-grid" role="group" aria-label="Extra options">
            {crossSellProducts.map((product) => (
              <li className="summary-extra-item" key={product.product_or_service_name}>
                <label className="summary-item-details">
                  <div>
                    <span>{formatProductName(product.product_or_service_name)}</span>
                    <span className="summary-item-description">{product.description}</span>
                  </div>
                  <span className="summary-item-price">{product.cost}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div></div>
      )}

      <div>
        <p>
          Expected total cost for the service is{" "}
          <span className="summary-price">{formattedTotalCost}</span>
        </p>
      </div>
    </section>
  );
}
