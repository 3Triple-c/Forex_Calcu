// pip value = (1 pip * lotunits)/exchange rate(price)
// PIP VALUE
function calculatePipValue(
  lotsize,
  pair,
  price = 1.0,
  accountCurrency = "USD"
) {
  let pipSize = pair.includes("JPY") ? 0.01 : 0.0001;
  let units = lotsize * 100000; //since 1 lot = 100000 unit
  let pipValue = pipSize * units;
  // if the account currency  == quote currency don't divide
  if (pair.slice(-3) === accountCurrency) {
    return pipValue.toFixed(2);
  }
  return (pipValue / price).toFixed(3);
}
// LOT SIZE
function calculateLotSize(
  accountBalance,
  riskPercent,
  stopLossPips,
  pair,
  price = 1.0,
  accountCurrency = "USD"
) {
  let riskAmount = accountBalance * (riskPercent / 100);
  let oneLotPipValue = calculatePipValue(1, pair, price, accountCurrency);
  let lots = riskAmount / (stopLossPips * oneLotPipValue);
  return lots.toFixed(2); //2 decimals
}
//stop loss calculation (pips)
function calculateStopLossPips(entryPrice, stopLossPrice, pair) {
  let pipSize = pair.includes("JPY") ? 0.01 : 0.0001;
  let difference = Math.abs(entryPrice - stopLossPrice);
  return difference / pipSize;
}
