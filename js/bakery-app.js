/**
 * Bakery & Confectionery Bill State Orchestrator & Event Controller
 */

(() => {
  const {
    DEFAULT_STATE,
    DEFAULT_BAKERY_ITEMS,
    generateInvoiceId,
    generateFssaiNo,
    generatePhoneNo,
    generateTransId,
    getTodayDate,
    getCurrentTime,
    escapeHtml
  } = window.BakeryConfig;

  const { getCurrencySymbol, calculateTotals } = window.BakeryCalculator;

  const {
    renderTemplate1,
    renderTemplate2,
    renderTemplate3
  } = window.BakeryTemplates;

  const { generatePDF, printBill } = window.BillPDF;

  // Reactive State
  const state = {
    ...DEFAULT_STATE,
    items: JSON.parse(JSON.stringify(DEFAULT_BAKERY_ITEMS || (DEFAULT_STATE && DEFAULT_STATE.items) || []))
  };

  // Live Preview Renderer
  function updateLivePreview() {
    const previewContainer = document.getElementById("receipt-preview");
    if (!previewContainer) return;

    const totals = calculateTotals(state);
    const symbol = getCurrencySymbol(state.currency);

    let html = "";
    switch (state.selectedTemplate) {
      case "template2":
        html = renderTemplate2(state, totals, symbol);
        break;
      case "template3":
        html = renderTemplate3(state, totals, symbol);
        break;
      case "template1":
      default:
        html = renderTemplate1(state, totals, symbol);
        break;
    }

    previewContainer.innerHTML = html;
  }

  // Render Items Table (only executed on add, delete, reset, or quick-presets)
  function renderItemsTable() {
    const tbody = document.getElementById("items-tbody");
    if (!tbody) return;

    const symbol = getCurrencySymbol(state.currency);

    tbody.innerHTML = state.items.map((item, index) => `
      <tr>
        <td>
          <textarea rows="2" placeholder="Item description (e.g. Chocolate Cake, Party Popper)" oninput="updateItem(${index}, 'description', this.value)">${escapeHtml(item.description)}</textarea>
        </td>
        <td style="width: 120px;">
          <input type="number" min="0" step="any" placeholder="0" value="${item.itemPrice || ''}" oninput="updateItem(${index}, 'itemPrice', parseFloat(this.value) || 0)" />
        </td>
        <td style="width: 90px;">
          <input type="number" min="1" step="1" placeholder="1" value="${item.quantity || ''}" oninput="updateItem(${index}, 'quantity', parseInt(this.value, 10) || 0)" />
        </td>
        <td style="width: 120px;">
          <input type="text" id="item-total-${index}" disabled value="${symbol} ${(item.total || 0).toFixed(0)}" style="background: #f1f5f9; font-weight: 600;" />
        </td>
        <td style="width: 80px; text-align: center;">
          <div style="display: flex; gap: 6px; justify-content: center;">
            <button type="button" class="btn-icon" title="Add item below" onclick="addItem(${index})">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </button>
            ${state.items.length > 1 ? `
              <button type="button" class="btn-icon destructive" title="Delete item" onclick="deleteItem(${index})">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            ` : ''}
          </div>
        </td>
      </tr>
    `).join("");
  }

  // Item Operations
  window.addItem = (index = -1) => {
    const newItem = { description: "", itemPrice: 0, quantity: 1, total: 0 };
    if (index === -1 || index === state.items.length - 1) {
      state.items.push(newItem);
    } else {
      state.items.splice(index + 1, 0, newItem);
    }
    renderItemsTable();
    updateLivePreview();
  };

  window.deleteItem = (index) => {
    if (state.items.length <= 1) return;
    state.items.splice(index, 1);
    renderItemsTable();
    updateLivePreview();
  };

  // Continuous typing handler: updates state and row total DOM without re-rendering inputs
  window.updateItem = (index, field, value) => {
    if (!state.items[index]) return;
    state.items[index][field] = value;
    if (field === "quantity" || field === "itemPrice") {
      state.items[index].total = (Number(state.items[index].quantity) || 0) * (Number(state.items[index].itemPrice) || 0);
      const symbol = getCurrencySymbol(state.currency);
      const totalEl = document.getElementById(`item-total-${index}`);
      if (totalEl) {
        totalEl.value = `${symbol} ${(state.items[index].total || 0).toFixed(0)}`;
      }
    }
    updateLivePreview();
  };

  // 1-Click Quick Bakery & Party Supply Adder
  window.addQuickItem = (desc, price, qty) => {
    state.items.push({
      description: desc,
      itemPrice: price,
      quantity: qty,
      total: price * qty
    });
    renderItemsTable();
    updateLivePreview();
    showToast(`Added ${desc}`);
  };

  // Form Field Updaters
  window.updateField = (field, value) => {
    state[field] = value;
    if (field === "currency") {
      const symbol = getCurrencySymbol(state.currency);
      state.items.forEach((item, idx) => {
        const totalEl = document.getElementById(`item-total-${idx}`);
        if (totalEl) {
          totalEl.value = `${symbol} ${(item.total || 0).toFixed(0)}`;
        }
      });
    }
    updateLivePreview();
  };

  window.selectTemplate = (templateId) => {
    state.selectedTemplate = templateId;
    const num = templateId.replace("template", "");
    state.downloadFileName = `Bakery Bill Template ${num}`;
    const fileInput = document.getElementById("downloadFileName");
    if (fileInput) fileInput.value = state.downloadFileName;

    document.querySelectorAll(".template-card").forEach(el => {
      el.classList.toggle("active", el.dataset.template === templateId);
    });

    updateLivePreview();
  };

  window.toggleCrambled = (value) => {
    state.crambled = (value === "crambled");
    updateLivePreview();
  };

  // Mobile Segmented View Controller
  window.switchMobileView = (view) => {
    const container = document.querySelector(".container");
    if (!container) return;
    const tabForm = document.getElementById("tab-btn-form");
    const tabPreview = document.getElementById("tab-btn-preview");
    const floatText = document.getElementById("floating-btn-text");
    const floatIcon = document.getElementById("floating-btn-icon");

    if (view === "preview") {
      container.classList.remove("form-active");
      container.classList.add("preview-active");
      if (tabForm) tabForm.classList.remove("active");
      if (tabPreview) tabPreview.classList.add("active");
      if (floatText) floatText.innerText = "Edit Form";
      if (floatIcon) floatIcon.innerText = "✏️";
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      container.classList.remove("preview-active");
      container.classList.add("form-active");
      if (tabForm) tabForm.classList.add("active");
      if (tabPreview) tabPreview.classList.remove("active");
      if (floatText) floatText.innerText = "View Live Receipt";
      if (floatIcon) floatIcon.innerText = "👁️";
    }
  };

  window.toggleMobileFloatingView = () => {
    const container = document.querySelector(".container");
    if (!container) return;
    if (container.classList.contains("preview-active")) {
      window.switchMobileView("form");
    } else {
      window.switchMobileView("preview");
    }
  };

  window.handleLogoUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      state.logoUrl = e.target.result;
      document.getElementById("logo-preview-img").src = state.logoUrl;
      document.getElementById("logo-preview-wrap").style.display = "flex";
      updateLivePreview();
    };
    reader.readAsDataURL(file);
  };

  window.clearLogo = () => {
    state.logoUrl = "";
    const fileEl = document.getElementById("logo-file");
    const wrapEl = document.getElementById("logo-preview-wrap");
    if (fileEl) fileEl.value = "";
    if (wrapEl) wrapEl.style.display = "none";
    updateLivePreview();
  };

  window.randomizeTransId = () => {
    state.transId = generateTransId();
    const el = document.getElementById("transId");
    if (el) el.value = state.transId;
    updateLivePreview();
    showToast(`Generated: ${state.transId}`);
  };

  // Reset / Clear Form
  window.clearForm = () => {
    state.bakeryName = "";
    state.bakeryAddress = "";
    state.phoneNo = generatePhoneNo();
    state.cin = "";
    state.fssaiNo = generateFssaiNo();
    state.customerName = "";
    state.cakeMessage = "";
    state.orderType = "Counter / Walk-in";
    state.invoiceId = generateInvoiceId();
    state.transId = generateTransId();
    state.billDate = getTodayDate();
    state.billTime = getCurrentTime();
    state.packingCharge = 0;
    state.crambled = false;
    state.logoUrl = "";
    state.logoAuthorized = false;
    state.items = [{ description: "", itemPrice: 0, quantity: 1, total: 0 }];

    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el && val !== undefined) el.value = val;
    };

    setVal("bakeryName", "");
    setVal("bakeryAddress", "");
    setVal("phoneNo", state.phoneNo);
    setVal("cin", "");
    setVal("fssaiNo", state.fssaiNo);
    setVal("customerName", "");
    setVal("cakeMessage", "");
    setVal("orderType", state.orderType);
    setVal("invoiceId", state.invoiceId);
    setVal("transId", state.transId);
    setVal("billDate", state.billDate);
    setVal("billTime", state.billTime);
    setVal("packingCharge", 0);
    setVal("crambled", "normal");

    const authEl = document.getElementById("logo-auth-check");
    if (authEl) authEl.checked = false;
    clearLogo();

    renderItemsTable();
    updateLivePreview();
    showToast("Form cleared to defaults");
  };

  // Validation
  function validateForm() {
    if (!state.bakeryName.trim()) {
      showToast("Please enter bakery / shop name", true);
      document.getElementById("bakeryName").focus();
      return false;
    }
    if (!state.bakeryAddress.trim()) {
      showToast("Please enter bakery address", true);
      document.getElementById("bakeryAddress").focus();
      return false;
    }
    if (state.logoUrl && !state.logoAuthorized) {
      showToast("Please authorize the use of the uploaded logo", true);
      document.getElementById("logo-auth-check").focus();
      return false;
    }
    const hasValidItem = state.items.some(item => item.description.trim() && item.total > 0);
    if (!hasValidItem) {
      showToast("Please add at least one item with description and price", true);
      return false;
    }
    return true;
  }

  // Toast Notification Helper
  function showToast(msg, isError = false) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.style.background = isError ? "#ef4444" : "#0f172a";
    toast.innerHTML = `<span>${escapeHtml(msg)}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  // PDF & Print Triggers
  window.generatePDF = () => generatePDF(state, validateForm, showToast, updateLivePreview);
  window.printBill = () => printBill(validateForm);

  // Initialize Application
  function init() {
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el && val !== undefined) el.value = val;
    };

    setVal("bakeryName", state.bakeryName);
    setVal("bakeryAddress", state.bakeryAddress);
    setVal("phoneNo", state.phoneNo);
    setVal("cin", state.cin);
    setVal("fssaiNo", state.fssaiNo);
    setVal("customerName", state.customerName);
    setVal("cakeMessage", state.cakeMessage);
    setVal("orderType", state.orderType);
    setVal("invoiceId", state.invoiceId);
    setVal("transId", state.transId);
    setVal("billDate", state.billDate);
    setVal("billTime", state.billTime);
    setVal("taxRate", state.taxRate);
    setVal("packingCharge", state.packingCharge);
    setVal("downloadFileName", state.downloadFileName);

    renderItemsTable();
    updateLivePreview();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
