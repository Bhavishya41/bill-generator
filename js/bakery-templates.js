/**
 * Bakery & Confectionery Bill Template Renderers
 * Supports 80mm POS Slip (302px), Modern Cake Studio (420px), and Classic Bake House Memo (450px)
 */

window.BakeryTemplates = (() => {
  const { formatDateDisplay, escapeHtml, multilineHtml } = window.BakeryConfig;

  // =========================================================================
  // Template 1: 80mm Bakery Thermal POS Slip (302px - Default)
  // =========================================================================
  function renderTemplate1(data, totals, symbol) {
    const isCrambled = data.crambled;
    const formattedDate = formatDateDisplay(data.billDate);

    const itemsHtml = data.items.map(item => `
      <tr>
        <td class="b1-c-item">${multilineHtml(item.description)}</td>
        <td class="b1-c-qty">${item.quantity}</td>
        <td class="b1-c-num">${symbol}${item.itemPrice}</td>
        <td class="b1-c-num" style="font-weight: 700;">${symbol}${item.total}</td>
      </tr>
    `).join("");

    return `
      <div class="b1-wrapper">
        <div id="print-target" class="b1-slip ${isCrambled ? 'crambled-bg' : ''}">
          ${data.logoUrl ? `
            <div class="b1-logo-block">
              <img src="${data.logoUrl}" class="b1-logo-img" alt="logo" />
            </div>
          ` : ''}
          <p class="b1-center b1-bold b1-title">${escapeHtml(data.bakeryName || "BAKERY & CAKE STUDIO")}</p>
          <p class="b1-center b1-tiny">${multilineHtml(data.bakeryAddress || "Bakery Address")}</p>
          ${data.phoneNo ? `<p class="b1-center b1-tiny">Ph: ${escapeHtml(data.phoneNo)}</p>` : ''}
          ${data.cinSelected !== "1" && data.cin ? `<p class="b1-center b1-tiny">GSTIN: ${escapeHtml(data.cin)}</p>` : ''}
          ${data.fssaiNo ? `<p class="b1-center b1-tiny">FSSAI Lic: ${escapeHtml(data.fssaiNo)}</p>` : ''}

          <div class="b1-rule"></div>
          <div class="b1-badge">BAKERY TAX INVOICE</div>
          <div class="b1-rule"></div>

          <p class="b1-row"><span>Bill No:</span><span class="b1-row-val">#${escapeHtml(data.invoiceId)}</span></p>
          <p class="b1-row"><span>Date & Time:</span><span class="b1-row-val">${formattedDate} ${escapeHtml(data.billTime)}</span></p>
          <p class="b1-row"><span>Order Type:</span><span class="b1-row-val">${escapeHtml(data.orderType || "Counter / Walk-in")}</span></p>
          <p class="b1-row"><span>Customer:</span><span class="b1-row-val">${escapeHtml(data.customerName || "Walk-in")}</span></p>

          <div class="b1-rule"></div>

          <table class="b1-items">
            <thead>
              <tr>
                <th class="b1-c-item">Item</th>
                <th class="b1-c-qty">Qty</th>
                <th class="b1-c-num">Rate</th>
                <th class="b1-c-num">Amt</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <div class="b1-rule"></div>

          <p class="b1-row"><span>Items: ${totals.totalItems} | Qty: ${totals.totalQty}</span><span class="b1-row-val">Sub: ${symbol}${totals.subtotal.toFixed(2)}</span></p>
          ${totals.packingCharge > 0 ? `
            <p class="b1-row"><span>Box / Packing Charge:</span><span class="b1-row-val">${symbol}${totals.packingCharge.toFixed(2)}</span></p>
          ` : ''}
          <p class="b1-row"><span>CGST (${totals.cgstRate}%):</span><span class="b1-row-val">${symbol}${totals.cgstAmount.toFixed(2)}</span></p>
          <p class="b1-row"><span>SGST (${totals.sgstRate}%):</span><span class="b1-row-val">${symbol}${totals.sgstAmount.toFixed(2)}</span></p>

          <div class="b1-grand-row">
            <span>GRAND TOTAL</span>
            <span>${symbol}${totals.grandTotal.toFixed(2)}</span>
          </div>

          ${data.cakeMessage && data.cakeMessage.trim() ? `
            <div class="b1-note-box">
              <strong>Cake Message:</strong> ${escapeHtml(data.cakeMessage)}
            </div>
          ` : ''}

          <p class="b1-row"><span>Paid Via:</span><span class="b1-row-val">${escapeHtml(data.paymentMethod)}</span></p>
          ${data.transId ? `<p class="b1-row"><span>Txn ID:</span><span class="b1-row-val">${escapeHtml(data.transId)}</span></p>` : ''}

          <div class="b1-barcode">
            <div class="b1-barcode-font">*${escapeHtml(data.invoiceId)}*</div>
            <div style="font-size: 9px; letter-spacing: 1px;">* ${escapeHtml(data.invoiceId)} *</div>
          </div>

          <p class="b1-center b1-bold" style="font-size: 10px; margin-top: 4px;">FRESHLY BAKED WITH LOVE!</p>
          <p class="b1-center b1-tiny">Thank You! Please Visit Again</p>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // Template 2: Modern Cake Studio & Patisserie Invoice (420px)
  // =========================================================================
  function renderTemplate2(data, totals, symbol) {
    const isCrambled = data.crambled;
    const formattedDate = formatDateDisplay(data.billDate);

    const itemsHtml = data.items.map((item, idx) => `
      <tr>
        <td style="width: 30px;">${idx + 1}</td>
        <td>${multilineHtml(item.description)}</td>
        <td style="text-align: center; width: 42px;">${item.quantity}</td>
        <td style="text-align: right; width: 68px;">${symbol}${item.itemPrice}</td>
        <td style="text-align: right; width: 76px; font-weight: 600;">${symbol}${item.total}</td>
      </tr>
    `).join("");

    return `
      <div class="b2-outer">
        <section id="print-target" class="b2-card ${isCrambled ? 'crambled-bg' : ''}">
          <div class="b2-header">
            ${data.logoUrl ? `<img src="${data.logoUrl}" class="b2-logo" alt="logo" />` : ''}
            <div class="b2-shop-name">${escapeHtml(data.bakeryName || "Cake Studio & Bakery")}</div>
            <div class="b2-address">${multilineHtml(data.bakeryAddress || "Bakery Address")}</div>
            <div class="b2-legal-row">
              ${data.phoneNo ? `<span><b>Ph:</b> ${escapeHtml(data.phoneNo)}</span>` : ''}
              ${data.cinSelected !== "1" && data.cin ? `<span><b>GSTIN:</b> ${escapeHtml(data.cin)}</span>` : ''}
              ${data.fssaiNo ? `<span><b>FSSAI:</b> ${escapeHtml(data.fssaiNo)}</span>` : ''}
            </div>
            <div class="b2-invoice-pill">Patisserie & Party Tax Invoice</div>
          </div>

          <div class="b2-meta-grid">
            <div class="b2-meta-col">
              <p><b>Bill No:</b> #${escapeHtml(data.invoiceId)}</p>
              <p><b>Date:</b> ${formattedDate} &nbsp; <b>Time:</b> ${escapeHtml(data.billTime)}</p>
              <p><b>Order Type:</b> ${escapeHtml(data.orderType || "Counter / Walk-in")}</p>
            </div>
            <div class="b2-meta-col b2-meta-right">
              <p><b>Customer:</b> ${escapeHtml(data.customerName || "Walk-in")}</p>
              <p><b>Payment:</b> ${escapeHtml(data.paymentMethod)}</p>
              ${data.transId ? `<p><b>Txn ID:</b> ${escapeHtml(data.transId)}</p>` : ''}
            </div>
          </div>

          <table class="b2-table">
            <thead>
              <tr>
                <th style="width: 30px;">Sn.</th>
                <th>Item Description</th>
                <th style="text-align: center; width: 42px;">Qty</th>
                <th style="text-align: right; width: 68px;">Rate</th>
                <th style="text-align: right; width: 76px;">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          ${data.cakeMessage && data.cakeMessage.trim() ? `
            <div class="b2-cake-note">
              <b>Cake Message / Note:</b> ${escapeHtml(data.cakeMessage)}
            </div>
          ` : ''}

          <div class="b2-totals-wrap">
            <div class="b2-total-line">
              <span>Sub Total (${totals.totalQty} items)</span>
              <span>${symbol}${totals.subtotal.toFixed(2)}</span>
            </div>
            ${totals.packingCharge > 0 ? `
              <div class="b2-total-line">
                <span>Box / Packing Charge</span>
                <span>${symbol}${totals.packingCharge.toFixed(2)}</span>
              </div>
            ` : ''}
            <div class="b2-total-line">
              <span>CGST (${totals.cgstRate}%)</span>
              <span>${symbol}${totals.cgstAmount.toFixed(2)}</span>
            </div>
            <div class="b2-total-line">
              <span>SGST (${totals.sgstRate}%)</span>
              <span>${symbol}${totals.sgstAmount.toFixed(2)}</span>
            </div>
            <div class="b2-grand-line">
              <span>Total Payable</span>
              <span>${symbol}${totals.grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <div class="b2-footer">
            <strong>Made Fresh Daily • Thank You for Celebrating With Us!</strong><br/>
            Keep cakes refrigerated & consume best before 24 hours.
          </div>
        </section>
      </div>
    `;
  }

  // =========================================================================
  // Template 3: Heritage Bake House & Confectionery Memo (Space Mono 450px)
  // =========================================================================
  function renderTemplate3(data, totals, symbol) {
    const isCrambled = data.crambled;
    const formattedDate = formatDateDisplay(data.billDate);

    const itemsHtml = data.items.map(item => `
      <tr>
        <td>${multilineHtml(item.description)}</td>
        <td style="text-align: right;">${symbol} ${item.itemPrice}</td>
        <td style="text-align: center;">${item.quantity}</td>
        <td style="text-align: right;">${symbol} ${item.total}</td>
      </tr>
    `).join("");

    return `
      <div class="b3-wrapper">
        <div id="print-target" class="b3-receipt ${isCrambled ? 'crambled-bg' : ''}">
          ${data.logoUrl ? `<img src="${data.logoUrl}" class="b3-logo-img" alt="logo" />` : ''}
          <div class="b3-name">${escapeHtml(data.bakeryName || "BAKERY HOUSE")}</div>
          <div class="b3-addr">
            ${multilineHtml(data.bakeryAddress || "Bakery Address")}<br/>
            Phone No: ${escapeHtml(data.phoneNo)}
          </div>
          ${data.cinSelected !== "1" && data.cin ? `<div class="b3-meta-line">GST No.: ${escapeHtml(data.cin)}</div>` : ''}
          ${data.fssaiNo ? `<div class="b3-meta-line">FSSAI No.: ${escapeHtml(data.fssaiNo)}</div>` : ''}

          <div class="b3-memo-title">BAKERY RETAIL MEMO</div>

          <div class="b3-bill-info">
            <div class="b3-flex-between">
              <div>BILL NO: ${escapeHtml(data.invoiceId)}</div>
              <div>TYPE: ${escapeHtml(data.orderType || "Counter")}</div>
            </div>
            <div class="b3-flex-between">
              <div>BILL DATE: ${formattedDate}</div>
              <div>TIME: ${escapeHtml(data.billTime)}</div>
            </div>
          </div>

          <table class="b3-table">
            <thead>
              <tr>
                <th>Particulars</th>
                <th style="text-align: right;">Rate</th>
                <th style="text-align: center;">Qty</th>
                <th style="text-align: right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
              <tr class="b3-subtotal-row">
                <td></td>
                <td>Total</td>
                <td style="text-align: center;">${totals.totalQty}</td>
                <td style="text-align: right;">${symbol} ${totals.subtotal.toFixed(0)}</td>
              </tr>
              ${totals.packingCharge > 0 ? `
                <tr>
                  <td></td>
                  <td>Box/Pack</td>
                  <td></td>
                  <td style="text-align: right;">${symbol} ${totals.packingCharge.toFixed(2)}</td>
                </tr>
              ` : ''}
              <tr>
                <td></td>
                <td>CGST</td>
                <td style="text-align: center;">${totals.cgstRate}%</td>
                <td style="text-align: right;">${symbol} ${totals.cgstAmount.toFixed(2)}</td>
              </tr>
              <tr>
                <td></td>
                <td>SGST</td>
                <td style="text-align: center;">${totals.sgstRate}%</td>
                <td style="text-align: right;">${symbol} ${totals.sgstAmount.toFixed(2)}</td>
              </tr>
              <tr class="b3-net-row">
                <td></td>
                <td>Net Amount</td>
                <td></td>
                <td style="text-align: right;">${symbol} ${totals.grandTotal.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>

          ${data.cakeMessage && data.cakeMessage.trim() ? `
            <div class="b3-cake-msg">
              <strong>Cake Message:</strong> ${escapeHtml(data.cakeMessage)}
            </div>
          ` : ''}

          <div class="b3-footer">
            Payment Method: ${escapeHtml(data.paymentMethod)}<br/>
            Transaction ID: ${escapeHtml(data.transId)}<br/>
            Customer Name: ${escapeHtml(data.customerName || "Customer")}<br/>
            <strong>Thank You! Visit Our Bakery Again</strong>
          </div>
        </div>
      </div>
    `;
  }

  return {
    renderTemplate1,
    renderTemplate2,
    renderTemplate3
  };
})();
