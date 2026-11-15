/**
 * Grocery & Super Store Bill Template Renderers
 * Decompiled from template-engine.web.app (MartBill/Preview1, MartBill/Preview2, DMartBill/Preview1)
 */

window.GroceryTemplates = (() => {
  const { formatDateDisplay, multilineHtml } = window.GroceryConfig;

  // =========================================================================
  // Template 1: Classic Mart / Grocery Receipt (Space Mono 450px)
  // =========================================================================
  function renderTemplate1(data, totals, symbol) {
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
      <div id="print-target" class="m1-wrapper">
        <div class="m1-bill ${isCrambled ? 'crambled-bg' : ''}">
          ${data.logoUrl ? `
            <div class="m1-brand-logo">
              <img src="${data.logoUrl}" class="m1-logo-img" alt="logo" />
            </div>
          ` : ''}
          <div class="m1-mart-name">${data.martName || "SUPERMARKET"}</div>
          <div class="m1-address">
            <span>${multilineHtml(data.martAddress || "Supermarket Address")}</span><br/>
            Phone No: ${data.phoneNo}
          </div>
          ${data.cinSelected !== "1" && data.cin ? `
            <div class="m1-shop-details">GST No.: ${data.cin}</div>
          ` : ''}
          <div class="m1-shop-details">FSSAI No.: ${data.fssaiNo}</div>
          <div class="m1-title-badge">RETAIL INVOICE</div>

          <div class="m1-bill-details">
            <div class="m1-flex m1-justify-between">
              <div>BILL NO: ${data.invoiceId}</div>
            </div>
            <div class="m1-flex m1-justify-between">
              <div>BILL DATE: ${formattedDate}</div>
              <div>TIME: ${data.billTime}</div>
            </div>
          </div>

          <table class="m1-table">
            <thead>
              <tr class="m1-header">
                <th>Particulars</th>
                <th style="text-align: right;">Rate</th>
                <th style="text-align: center;">Qty</th>
                <th style="text-align: right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
              <tr class="m1-total">
                <td></td>
                <td>Total</td>
                <td></td>
                <td style="text-align: right;">${symbol} ${totals.subtotal.toFixed(0)}</td>
              </tr>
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
              <tr class="m1-net-amount">
                <td></td>
                <td>Net Amount</td>
                <td></td>
                <td style="text-align: right;">${symbol} ${totals.grandTotal.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>

          <div class="m1-footer">
            Payment Method: ${data.paymentMethod}<br/>
            Transaction ID: ${data.transId}<br/>
            Customer Name: ${data.customerName || "Customer"}<br/>
            <strong>Thank You ! Please visit again</strong>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // Template 2: Modern Supermarket Tabular Invoice (Arial 450px)
  // =========================================================================
  function renderTemplate2(data, totals, symbol) {
    const isCrambled = data.crambled;
    const formattedDate = formatDateDisplay(data.billDate);

    const itemsHtml = data.items.map((item, index) => `
      <tr>
        <td style="width: 40px; padding-left: 2px;">${index + 1}</td>
        <td>${multilineHtml(item.description)}</td>
        <td style="text-align: center; width: 40px;">${item.quantity}</td>
        <td style="text-align: right; width: 75px;">${symbol} ${item.itemPrice}</td>
        <td style="text-align: right; width: 75px; padding-right: 2px;">${symbol} ${item.total}</td>
      </tr>
    `).join("");

    return `
      <div id="print-target" class="m2-outer">
        <section class="m2-sheet ${isCrambled ? 'crambled-bg' : ''}">
          <div class="m2-brand">
            ${data.logoUrl ? `
              <img src="${data.logoUrl}" style="max-width: 90px; max-height: 45px; margin-bottom: 6px;" alt="logo" />
            ` : ''}
            <div class="m2-mart-name">${data.martName || "SUPERMARKET"}</div>
            <div class="m2-address">${multilineHtml(data.martAddress || "Supermarket Address")}</div>
            ${data.cinSelected !== "1" && data.cin ? `
              <div class="m2-meta-p"><b>GSTIN:</b> ${data.cin}</div>
            ` : ''}
            <div class="m2-meta-p"><b>FSSAI No.:</b> ${data.fssaiNo}</div>
            <div class="m2-meta-p"><b>Phone:</b> ${data.phoneNo}</div>
            <div class="m2-meta-p" style="margin-top: 4px;"><b>Date:</b> ${formattedDate} | <b>Time:</b> ${data.billTime} | <b>Bill #:</b> ${data.invoiceId}</div>
            <hr class="m2-divider" />
          </div>

          <table class="m2-items-table">
            <thead>
              <tr>
                <th style="width: 40px; padding-left: 2px;">Sn.</th>
                <th>Item Name</th>
                <th style="text-align: center; width: 40px;">Qty</th>
                <th style="text-align: right; width: 75px;">Net Amt</th>
                <th style="text-align: right; width: 75px; padding-right: 2px;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <table class="m2-highlight-table">
            <thead>
              <tr>
                <th style="font-weight: 700;">Sub Total</th>
                <th></th>
                <th></th>
                <th></th>
                <th style="text-align: right; font-weight: 700;">${symbol} ${totals.subtotal.toFixed(0)}</th>
              </tr>
            </thead>
          </table>

          <table class="m2-savings-table">
            <thead>
              <tr>
                <td>Total Saving In ${symbol}:</td>
                <td style="text-align: right;">${symbol} ${totals.taxableAmount.toFixed(2)}</td>
              </tr>
              <tr>
                <td>Total Saving In %:</td>
                <td style="text-align: right;">${(totals.taxRate).toFixed(2)}%</td>
              </tr>
            </thead>
          </table>

          <table class="m2-highlight-table" style="background: #fcbd0275 !important;">
            <thead>
              <tr>
                <th style="font-weight: 700; font-size: 14px;">Total</th>
                <th></th>
                <th></th>
                <th></th>
                <th style="text-align: right; font-weight: 700; font-size: 14px;">${symbol} ${totals.grandTotal.toFixed(2)}</th>
              </tr>
            </thead>
          </table>

          <div class="m2-footer">
            Payment Method: ${data.paymentMethod}<br/>
            Transaction ID: ${data.transId}<br/>
            Customer Name: ${data.customerName || "Customer"}<br/>
            <strong>Thank You ! Please visit again</strong>
          </div>
        </section>
      </div>
    `;
  }

  // =========================================================================
  // Template 3: Authentic 80mm Thermal POS Roll (DMart / Hypermarket Style - 302px)
  // =========================================================================
  function renderTemplate3(data, totals, symbol) {
    const isCrambled = data.crambled;
    const formattedDate = formatDateDisplay(data.billDate);

    const itemsHtml = data.items.map((item, idx) => `
      <tr>
        <td class="dm-c-part">${item.description}</td>
        <td class="dm-c-num" style="text-align: center;">${item.quantity}</td>
        <td class="dm-c-num">${symbol} ${item.itemPrice}</td>
        <td class="dm-c-num" style="font-weight: 600;">${symbol} ${item.total}</td>
      </tr>
    `).join("");

    return `
      <div id="print-target" class="dm-wrapper">
        <div class="dm-roll ${isCrambled ? 'crambled-bg' : ''}">
          ${data.logoUrl ? `
            <div class="dm-logo-block">
              <img src="${data.logoUrl}" class="dm-logo-img" alt="logo" />
            </div>
          ` : ''}
          <p class="dm-center dm-bold" style="font-size: 13px;">${data.martName || "SUPERMARKET"}</p>
          <div class="dm-rule dm-rule-dash"></div>
          ${data.cinSelected !== "1" && data.cin ? `
            <p class="dm-center dm-tiny">GSTIN: ${data.cin}</p>
          ` : ''}
          <p class="dm-center dm-tiny">FSSAI: ${data.fssaiNo}</p>
          <div class="dm-rule dm-rule-dash"></div>
          <p class="dm-center dm-bold dm-title">TAX INVOICE</p>

          <p class="dm-row">
            <span>Invoice No:</span>
            <span class="dm-row-val">${data.invoiceId}</span>
          </p>
          <p class="dm-row">
            <span>Invoice Date:</span>
            <span class="dm-row-val">${formattedDate} ${data.billTime}</span>
          </p>
          <p class="dm-row">
            <span>Customer:</span>
            <span class="dm-row-val">${data.customerName || "Walk-in"}</span>
          </p>

          <div class="dm-rule dm-rule-dash"></div>

          <table class="dm-items">
            <thead>
              <tr>
                <th class="dm-c-part">Item Description</th>
                <th class="dm-c-num" style="text-align: center;">Qty</th>
                <th class="dm-c-num">Rate</th>
                <th class="dm-c-num">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <div class="dm-rule dm-rule-dash"></div>

          <div class="dm-summary-line">
            <span class="dm-bold">Items: ${totals.totalItems}</span>
            <span class="dm-bold">Qty: ${totals.totalQty}</span>
            <span class="dm-bold">Amt: ${symbol} ${totals.grandTotal.toFixed(2)}</span>
          </div>

          <div class="dm-rule dm-rule-dash"></div>

          <p class="dm-savings">*** TOTAL SAVINGS: ${symbol} ${totals.taxableAmount.toFixed(2)} ***</p>

          <div class="dm-rule dm-rule-dash"></div>

          <p class="dm-row">
            <span>Subtotal:</span>
            <span class="dm-row-val">${symbol} ${totals.subtotal.toFixed(2)}</span>
          </p>
          <p class="dm-row">
            <span>CGST (${totals.cgstRate}%):</span>
            <span class="dm-row-val">${symbol} ${totals.cgstAmount.toFixed(2)}</span>
          </p>
          <p class="dm-row">
            <span>SGST (${totals.sgstRate}%):</span>
            <span class="dm-row-val">${symbol} ${totals.sgstAmount.toFixed(2)}</span>
          </p>
          <p class="dm-row" style="font-size: 12px; font-weight: 700; border-top: 1px dashed #222; padding-top: 4px;">
            <span>TOTAL AMOUNT:</span>
            <span class="dm-row-val">${symbol} ${totals.grandTotal.toFixed(2)}</span>
          </p>
          <p class="dm-row">
            <span>Paid By (${data.paymentMethod}):</span>
            <span class="dm-row-val">${symbol} ${totals.grandTotal.toFixed(2)}</span>
          </p>
          ${data.transId ? `
            <p class="dm-row">
              <span>Txn Ref:</span>
              <span class="dm-row-val">${data.transId}</span>
            </p>
          ` : ''}

          <div class="dm-rule dm-rule-dash"></div>

          <!-- Barcode simulation -->
          <div style="text-align: center; margin: 8px 0;">
            <div style="font-family: 'Libre Barcode 39', monospace, sans-serif; font-size: 26px; letter-spacing: 2px;">*${data.invoiceId}*</div>
            <div style="font-size: 9px; letter-spacing: 1px;">* ${data.invoiceId} *</div>
          </div>

          <p class="dm-footer-addr">${multilineHtml(data.martAddress || "")}</p>
          <p class="dm-center dm-bold" style="font-size: 10px; margin-top: 4px;">THANK YOU FOR SHOPPING WITH US!</p>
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
