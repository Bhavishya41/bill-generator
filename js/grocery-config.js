/**
 * Configuration & Constants for Super Store & Grocery Bill Generator
 * Reverse-engineered from portal.billgenerator.in/grocery-bill
 */

window.GroceryConfig = (() => {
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

  const DEFAULT_GROCERY_ITEMS = [
    { description: "Lay's Classic Salted Potato Chips 50g", itemPrice: 20, quantity: 3, total: 60 },
    { description: "Coca-Cola Original Soft Drink 750ml", itemPrice: 45, quantity: 2, total: 90 },
    { description: "Amul Vanilla Magic Ice Cream 1L", itemPrice: 180, quantity: 1, total: 180 },
    { description: "Aashirvaad Shudh Chakki Atta 5kg", itemPrice: 265, quantity: 1, total: 265 },
    { description: "Cadbury Dairy Milk Silk Chocolate 150g", itemPrice: 175, quantity: 2, total: 350 },
    { description: "Fortune Sunlite Refined Sunflower Oil 1L", itemPrice: 145, quantity: 2, total: 290 },
    { description: "Amul Pasteurised Butter 500g", itemPrice: 275, quantity: 1, total: 275 }
  ];

  const DEFAULT_STATE = {
    selectedTemplate: "template1",
    crambled: false,
    martName: "SuperFresh Hypermarket",
    martAddress: "Shop No. 12-15, Commercial Complex, Sector 21\nBangalore, Karnataka - 560034",
    phoneNo: generatePhoneNo(),
    cinSelected: "2", // "1" for None, "2" for GST No
    cin: "29AABCS8892F1ZN",
    fssaiNo: generateFssaiNo(),
    invoiceId: generateInvoiceId(),
    transId: generateTransId(),
    billDate: getTodayDate(),
    billTime: getCurrentTime(),
    customerName: "Rahul Sharma",
    currency: "Indian Rupee ::- ₹",
    paymentMethod: "UPI",
    taxRate: 5,
    downloadFileName: "Mart Bill Template 1",
    logoUrl: "",
    logoAuthorized: false,
    items: [...DEFAULT_GROCERY_ITEMS]
  };

  return {
    generatePhoneNo,
    generateInvoiceId,
    generateFssaiNo,
    generateTransId,
    getCurrentTime,
    getTodayDate,
    formatDateDisplay,
    multilineHtml,
    PAYMENT_METHODS,
    DEFAULT_GROCERY_ITEMS,
    DEFAULT_STATE
  };
})();
