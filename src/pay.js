function calculatePay(hours, rate, taxPercent) {
  const pay = Math.min(hours, 40) * rate;
  const overtimePay = Math.max(hours - 40, 0) * rate * 1.5;
  return { pay, overtimePay, totalPay: pay + overtimePay, tax: pay * (taxPercent / 100) };
}

function parseNumber(value) {
  const normalized = value.trim().replace(',', '.');
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized)) return NaN;
  return Number(normalized);
}

module.exports = { calculatePay, parseNumber };
