/**
 * Universal Currency & Pricing Formatter for SKYLA AI TRAVELS
 * Standards: Indian Rupee (₹ / INR) with proper Indian numbering system (en-IN)
 */

// Exchange rate: 1 USD = 85 INR (used to convert existing data model values to authentic INR)
export const USD_TO_INR_RATE = 85;

/**
 * Converts a base USD amount to INR and formats with ₹ and en-IN commas
 * Example: 1200 USD -> "₹1,02,000"
 */
export const formatINR = (usdAmount) => {
  if (usdAmount === undefined || usdAmount === null || isNaN(usdAmount)) {
    return '₹0';
  }
  const inr = Math.round(usdAmount * USD_TO_INR_RATE);
  return `₹${inr.toLocaleString('en-IN')}`;
};

/**
 * Formats a raw INR amount directly with ₹ and en-IN commas
 * Example: 250000 -> "₹2,50,000"
 */
export const formatRawINR = (inrAmount) => {
  if (inrAmount === undefined || inrAmount === null || isNaN(inrAmount)) {
    return '₹0';
  }
  return `₹${Math.round(inrAmount).toLocaleString('en-IN')}`;
};

/**
 * Formats a compact INR amount (e.g. for small tags or badges)
 * Example: 150000 -> "₹1.5 Lakh"
 */
export const formatCompactINR = (usdAmount) => {
  const inr = Math.round((usdAmount || 0) * USD_TO_INR_RATE);
  if (inr >= 10000000) {
    return `₹${(inr / 10000000).toFixed(2)} Cr`;
  }
  if (inr >= 100000) {
    return `₹${(inr / 100000).toFixed(1)} Lakh`;
  }
  return `₹${inr.toLocaleString('en-IN')}`;
};
