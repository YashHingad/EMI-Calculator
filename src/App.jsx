import React, { useState, useMemo } from "react";

const initialValues = {
  amount: "1000000",
  rate: "9",
  tenure: "5",
};

const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const calculateEmi = (principal, annualRate, years) => {
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    return {
      emi: principal / months,
      principal,
      totalPayment: principal,
      totalInterest: 0,
    };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const emi = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayment = emi * months;

  return {
    emi,
    principal,
    totalPayment,
    totalInterest: totalPayment - principal,
  };
};

function PaymentBreakdown({ principal, interest }) {
  const total = principal + interest;

  if (total <= 0) return null;

  const principalPercentage = (principal / total) * 100;
  const interestPercentage = (interest / total) * 100;

  return (
    <div className="emi-chart-section">
      <h3>Payment Breakdown</h3>

      <div className="emi-chart-content">
        <div
          className="emi-donut"
          style={{
            background: `conic-gradient(
              #2563eb 0% ${principalPercentage}%,
              #f59e0b ${principalPercentage}% 100%
            )`,
          }}
        >
          <div className="emi-donut-center">
            <span>Total Payment</span>
            <strong>{formatINR(total)}</strong>
          </div>
        </div>

        <div className="emi-chart-legend">
          <div className="emi-legend-item">
            <span className="emi-legend-dot principal-dot" />
            <div>
              <span>Principal ({principalPercentage.toFixed(1)}%)</span>
              <strong>{formatINR(principal)}</strong>
            </div>
          </div>

          <div className="emi-legend-item">
            <span className="emi-legend-dot interest-dot" />
            <div>
              <span>Interest ({interestPercentage.toFixed(1)}%)</span>
              <strong>{formatINR(interest)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [values, setValues] = useState(initialValues);

  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const tenure = Number(values.tenure);

  const isValid =
    values.amount !== "" &&
    values.rate !== "" &&
    values.tenure !== "" &&
    Number.isFinite(amount) &&
    Number.isFinite(rate) &&
    Number.isFinite(tenure) &&
    amount >= 10000 &&
    amount <= 100000000 &&
    rate >= 0 &&
    rate <= 30 &&
    tenure >= 1 &&
    tenure <= 30;

  const result = useMemo(() => {
    if (!isValid) return null;

    return calculateEmi(amount, rate, tenure);
  }, [amount, rate, tenure, isValid]);

  const updateValue = (name, value) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetCalculator = () => {
    setValues(initialValues);
  };

  const controls = [
    {
      name: "amount",
      label: "Loan Amount",
      min: 10000,
      max: 100000000,
      step: 10000,
      display: formatINR(amount || 0),
    },
    {
      name: "rate",
      label: "Interest Rate",
      min: 0,
      max: 30,
      step: 0.1,
      display: `${values.rate || 0}%`,
    },
    {
      name: "tenure",
      label: "Loan Tenure",
      min: 1,
      max: 30,
      step: 1,
      display: `${values.tenure || 0} years`,
    },
  ];

  return (
    <main className="emi-page">
      <section className="emi-hero">
        <p>PLAN YOUR LOAN</p>
        <h1>Loan EMI Calculator</h1>
        <p>
          Calculate your monthly loan payments and understand how much interest
          you will pay over the loan period.
        </p>
      </section>

      <section className="emi-calculator">
        <div className="emi-input-panel">
          <div className="emi-panel-heading">
            <div>
              <h2>Loan Details</h2>
              <p>Adjust the values to calculate your EMI.</p>
            </div>

            <button type="button" onClick={resetCalculator}>
              Reset
            </button>
          </div>

          {controls.map((control) => (
            <div className="emi-control" key={control.name}>
              <div className="emi-control-heading">
                <label htmlFor={`${control.name}-input`}>{control.label}</label>

                <input
                  id={`${control.name}-input`}
                  type="number"
                  min={control.min}
                  max={
                    control.name === "amount"
                      ? 100000000
                      : control.name === "rate"
                        ? 30
                        : 30
                  }
                  step={control.step}
                  value={values[control.name]}
                  onChange={(e) => updateValue(control.name, e.target.value)}
                />
              </div>

              <input
                type="range"
                min={control.min}
                max={control.max}
                step={control.step}
                value={Math.min(
                  control.max,
                  Math.max(
                    control.min,
                    Number(values[control.name]) || control.min,
                  ),
                )}
                onChange={(e) => updateValue(control.name, e.target.value)}
                aria-label={`${control.label} slider`}
              />
            </div>
          ))}

          {!isValid && (
            <p className="emi-error">
              Enter a valid loan amount (₹10,000–₹10 Cr), interest rate (0–30%)
              and tenure (1–30 years).
            </p>
          )}
        </div>

        <div className="emi-results-panel">
          <p>Your monthly EMI</p>

          <h2>{result ? formatINR(result.emi) : "—"}</h2>

          <div className="emi-summary">
            <div>
              <span>Principal Amount</span>
              <strong>{result ? formatINR(amount) : "—"}</strong>
            </div>

            {result && (
              <PaymentBreakdown
                principal={result.principal}
                interest={result.totalInterest}
              />
            )}

            <div>
              <span>Total Interest</span>
              <strong>{result ? formatINR(result.totalInterest) : "—"}</strong>
            </div>

            <div>
              <span>Total Payment</span>
              <strong>{result ? formatINR(result.totalPayment) : "—"}</strong>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
