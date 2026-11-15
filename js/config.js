/**
 * Application Configuration & Constants
 * Reverse-engineered from portal.billgenerator.in/restaurant-bill
 */

window.BillConfig = (() => {
  const generateTableNo = () => Math.floor(10 + 90 * Math.random()).toString();
  const generateInvoiceId = () => Math.floor(1000 + 9000 * Math.random()).toString();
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

  const multilineHtml = (text) => {
    if (!text) return "";
    return text.replace(/\n/g, "<br/>");
  };

  const PAYMENT_METHODS = [
    { value: "Cash", label: "Cash" },
    { value: "Online", label: "Online" },
    { value: "Card", label: "Card" },
    { value: "UPI", label: "UPI" },
    { value: "Net Banking", label: "Net Banking" }
  ];

  const DEFAULT_STATE = {
    selectedTemplate: "template4", // Default on portal is template4
    crambled: false,
    restaurantName: "The Spice Garden",
    restaurantAddress: "123 MG Road, Bangalore, Karnataka - 560001",
    cinSelected: "2", // "1" for None, "2" for GST No
    cin: "29AABCU9603R1ZX",
    tableNo: generateTableNo(),
    invoiceId: generateInvoiceId(),
    transId: generateTransId(),
    billDate: getTodayDate(),
    billTime: getCurrentTime(),
    customerName: "Rahul Sharma",
    currency: "Indian Rupee ::- ₹",
    paymentMethod: "Cash",
    taxRate: 10,
    downloadFileName: "Restaurant Bill Template 4",
    logoUrl: "",
    logoAuthorized: false,
    items: [
      { description: "Paneer Butter Masala", itemPrice: 350, quantity: 2, total: 700 },
      { description: "Garlic Naan", itemPrice: 60, quantity: 4, total: 240 },
      { description: "Mango Lassi", itemPrice: 120, quantity: 2, total: 240 },
      { description: "Veg Biryani", itemPrice: 280, quantity: 1, total: 280 }
    ]
  };

  return {
    generateTableNo,
    generateInvoiceId,
    generateTransId,
    getCurrentTime,
    getTodayDate,
    formatDateDisplay,
    multilineHtml,
    PAYMENT_METHODS,
    DEFAULT_STATE
  };
})();
