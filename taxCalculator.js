function calculateTax(income, rate) {
  if (typeof income !== "number" || typeof rate !== "number" || isNaN(income) || isNaN(rate)) {
    throw new Error("Invalid input: income and rate must be numbers");
  }
  if (income < 0 || rate < 0) {
    throw new Error("Invalid input: income and rate cannot be negative");
  }
  return (income * rate) / 100;
}

function calculateNetIncome(income, tax) {
  if (typeof income !== "number" || typeof tax !== "number" || isNaN(income) || isNaN(tax)) {
    throw new Error("Invalid input: income and tax must be numbers");
  }
  return income - tax;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateTax, calculateNetIncome };
}
