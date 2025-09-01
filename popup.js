document.getElementById("calculate").addEventListener("click", () => {
  const balance = parseFloat(document.getElementById("balance").value) || 0;
  const risk = parseFloat(document.getElementById("risk").value) || 0;
  const pair = document.getElementById("pair").value.toUpperCase().trim();
  const stopLossprice =
    parseFloat(document.getElementById("stopLossPrice").value) || 0;
  const entry = parseFloat(document.getElementById("entry").value) || 0;
  const price = parseFloat(document.getElementById("price").value) || 1;

  //auto calc stop loss in pips
  const stopLossPips = calculateStopLossPips(entry, stopLossprice, pair);
  // pip value for 0.1 lotsize
  const pipValue = calculatePipValue(0.1, pair, price, "USD");
  // lot size
  const lotsize = calculateLotSize(
    balance,
    risk,
    stopLossPips,
    pair,
    price,
    "USD"
  );
  document.getElementById(
    "stopLossPips"
  ).innerText = `Stop Loss: ${stopLossPips} pips`;
  document.getElementById(
    "pipValue"
  ).innerText = `Pip Value (0.10 lot):${pipValue}`;
  document.getElementById(
    "lotSize"
  ).innerText = `Recommended Lot Size : ${lotsize}`;
});

// Dark mode toggle
document.addEventListener("DOMContentLoaded", () => {
  const darkToggle = document.getElementById("darkModeToggle");
  // load saved preference
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
    darkToggle.checked = true;
  }
  darkToggle.addEventListener("change", () => {
    if (darkToggle.checked) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("darkMode", "true");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("dakMode", "false");
    }
  });
});
