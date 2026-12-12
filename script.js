function handleCalculate() {
  const income = parseFloat(document.getElementById("income").value);
  const rate = parseFloat(document.getElementById("rate").value);
  const resultDiv = document.getElementById("result");

  try {
    const tax = calculateTax(income, rate);
    const netIncome = calculateNetIncome(income, tax);
    resultDiv.innerText = `Tax: $${tax.toFixed(2)} | Net Income: $${netIncome.toFixed(2)}`;
  } catch (err) {
    resultDiv.innerText = err.message;
  }
}
