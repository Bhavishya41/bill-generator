/**
 * Configuration & Constants for Bakery & Confectionery Bill Generator
 * Tailored for cakes, pastries, baked goods, and party supplies
 */

window.BakeryConfig = (() => {
  const generatePhoneNo = () => (Math.floor(6e9 + 3.99e9 * Math.random())).toString();
  const generateInvoiceId = () => (Math.floor(1000 + 9000 * Math.random())).toString();
  const generateFssaiNo = () => (Math.floor(100000 + 900000 * Math.random())).toString();
  const generateTransId = () => "TXN" + Math.floor(10000000 + 90000000 * Math.random()).toString();

  const getCurrentTime = () => {
    const d = new Date();
    return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
  };

  const getTodayDate = () => new Date().toISOString().split("T")[0];

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return "";
    try {
      const d = new Date(dateStr);
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const day = d.getDate().toString().padStart(2, "0");
      const month = months[d.getMonth()];
      const year = d.getFullYear();
      return `${day} ${month} ${year}`;
    } catch (e) {
      return dateStr;
    }
  };

  const escapeHtml = (text) => {
    if (text === null || text === undefined) return "";
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  const multilineHtml = (text) => {
    if (!text) return "";
    return escapeHtml(text).replace(/\n/g, "<br/>");
  };

  const ORDER_TYPES = [
    "Counter / Walk-in",
    "Custom Cake Order",
    "Takeaway / Parcel",
    "Home Delivery"
  ];

  const PAYMENT_METHODS = [
    { value: "UPI", label: "UPI" },
    { value: "Cash", label: "Cash" },
    { value: "Card", label: "Card" },
    { value: "Online", label: "Online" },
    { value: "Net Banking", label: "Net Banking" }
  ];

  const DEFAULT_BAKERY_ITEMS = [
    { description: "Chocolate Truffle Cake (1 kg)", itemPrice: 850, quantity: 1, total: 850 },
    { description: "Dutch Truffle Pastry", itemPrice: 110, quantity: 4, total: 440 },
    { description: "Red Velvet Pastry", itemPrice: 125, quantity: 2, total: 250 },
    { description: "Party Popper (Confetti Cannon)", itemPrice: 120, quantity: 2, total: 240 },
    { description: "Magic Sparkle Candles (Pack of 6)", itemPrice: 60, quantity: 1, total: 60 },
    { description: "Birthday Banner & Foil Balloons Set", itemPrice: 150, quantity: 1, total: 150 }
  ];

  const DEFAULT_STATE = {
    selectedTemplate: "template1",
    crambled: false,
    bakeryName: "OvenFresh Bakery & Cake Studio",
    bakeryAddress: "Shop No. 8, Blossom Arcade, MG Road\nBangalore, Karnataka - 560001",
    phoneNo: generatePhoneNo(),
    cinSelected: "2", // "1" for None, "2" for GST No
    cin: "29AABCO4521K1Z8",
    fssaiNo: generateFssaiNo(),
    invoiceId: generateInvoiceId(),
    transId: generateTransId(),
    billDate: getTodayDate(),
    billTime: getCurrentTime(),
    orderType: "Counter / Walk-in",
    cakeMessage: "Happy Birthday!",
    customerName: "Ananya Verma",
    currency: "Indian Rupee ::- ₹",
    paymentMethod: "UPI",
    taxRate: 5,
    packingCharge: 0,
    downloadFileName: "Bakery Bill Template 1",
    logoUrl: "",
    logoAuthorized: false,
    items: [...DEFAULT_BAKERY_ITEMS]
  };

  return {
    generatePhoneNo,
    generateInvoiceId,
    generateFssaiNo,
    generateTransId,
    getCurrentTime,
    getTodayDate,
    formatDateDisplay,
    escapeHtml,
    multilineHtml,
    ORDER_TYPES,
    PAYMENT_METHODS,
    DEFAULT_BAKERY_ITEMS,
    DEFAULT_STATE
  };
})();
