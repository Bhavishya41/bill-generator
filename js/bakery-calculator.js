/**
 * Calculation Engine for Bakery & Confectionery Bill Generator
 */

window.BakeryCalculator = (() => {
  const getCurrencySymbol = (currencyStr) => {
    if (currencyStr && currencyStr.includes("::-")) {
      return currencyStr.split("::-")[1].trim();
    }
    return "₹";
  };

  const calculateTotals = (state) => {
    const subtotal = state.items.reduce((sum, item) => sum + (Number(item.total) || 0), 0);
    const totalQty = state.items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
    const totalItems = state.items.length;

    const packingCharge = Math.max(0, Number(state.packingCharge) || 0);
    const taxableBase = subtotal + packingCharge;

    const taxRate = Math.max(0, Number(state.taxRate) || 0);
    const cgstRate = taxRate / 2;
    const sgstRate = taxRate / 2;
    const taxableAmount = taxableBase * (taxRate / 100);
    const cgstAmount = taxableAmount / 2;
    const sgstAmount = taxableAmount / 2;
    const grandTotal = taxableBase + taxableAmount;

    return {
      subtotal,
      packingCharge,
      taxableBase,
      totalQty,
      totalItems,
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
