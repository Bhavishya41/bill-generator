/**
 * Calculation Engine for Super Store & Grocery Bill Generator
 * Reverse-engineered from portal.billgenerator.in/grocery-bill
 */

window.GroceryCalculator = (() => {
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

    const taxRate = Number(state.taxRate) || 0;
    const cgstRate = taxRate / 2;
    const sgstRate = taxRate / 2;
    const taxableAmount = subtotal * (taxRate / 100);
    const cgstAmount = taxableAmount / 2;
    const sgstAmount = taxableAmount / 2;
    const grandTotal = subtotal + taxableAmount;

    // Grocery savings simulation (often ~8-12% MRP discounts in supermarkets)
    const savingsAmount = taxableAmount > 0 ? taxableAmount : Math.round(subtotal * 0.1);
    const savingsPercent = taxRate > 0 ? taxRate : 10;

    return {
      subtotal,
      totalQty,
      totalItems,
      taxRate,
      cgstRate,
      sgstRate,
      taxableAmount,
      cgstAmount,
      sgstAmount,
      grandTotal,
      savingsAmount,
      savingsPercent
    };
  };

  return {
    getCurrencySymbol,
    calculateTotals
  };
})();
