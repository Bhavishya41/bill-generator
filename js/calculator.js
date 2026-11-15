/**
 * Pure Calculation Engine
 * Reverse-engineered from portal.billgenerator.in/restaurant-bill
 */

window.BillCalculator = (() => {
  const getCurrencySymbol = (currencyStr) => {
    if (currencyStr && currencyStr.includes("::-")) {
      return currencyStr.split("::-")[1].trim();
    }
    return "₹";
  };

  const calculateTotals = (state) => {
    const subtotal = state.items.reduce((sum, item) => sum + (Number(item.total) || 0), 0);
    const taxRate = Number(state.taxRate) || 0;
    const cgstRate = taxRate / 2;
    const sgstRate = taxRate / 2;
    const taxableAmount = subtotal * (taxRate / 100);
    const cgstAmount = taxableAmount / 2;
    const sgstAmount = taxableAmount / 2;
    const grandTotal = subtotal + taxableAmount;

    return {
      subtotal,
      taxRate,
      cgstRate,
      sgstRate,
      taxableAmount,
      cgstAmount,
      sgstAmount,
      grandTotal
    };
  };

  return {
    getCurrencySymbol,
    calculateTotals
  };
})();
