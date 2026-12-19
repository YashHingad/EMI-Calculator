# Loan EMI Calculator

A responsive loan EMI calculator built with React and Vite.

## Features

- Real-time EMI Calculation: Automatically calculates monthly EMI whenever loan details change.

- Flexible Loan Inputs: Enter loan amount, annual interest rate, and repayment tenure.

- Interactive Sliders: Adjust loan parameters using synchronized range sliders and number inputs.

- Payment Breakdown: Visualize principal and total interest using a donut chart.

- Input Validation: Displays field-specific errors for invalid or missing values.

- Reset Functionality: Restore the calculator to its default values.

- Zero Interest Support: Calculates repayments correctly when the interest rate is 0%.

- Responsive Design: Works across desktop, tablet, and mobile screens.

- EMI FAQs: Includes helpful information about loan repayments and EMI calculations.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## EMI formula

For a reducing-balance loan:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

- `P`: principal loan amount
- `r`: monthly interest rate (annual rate / 12 / 100)
- `n`: number of monthly instalments

For a 0% interest rate, EMI is principal divided by the number of months.

> This calculator provides an estimate. Lender fees, payment dates, and rounding rules can change the final repayment amount.

- <img width="886" height="1867" alt="screenshot" src="https://github.com/user-attachments/assets/80b57789-9602-4d60-ad03-1c5d60b026b4" />

