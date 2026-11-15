/**
 * Exact Receipt Template Renderers
 * Decompiled from template-engine.web.app/js/app.js (Preview1, Preview2, Preview3, Preview4)
 */

window.BillTemplates = (() => {
  const { formatDateDisplay, multilineHtml } = window.BillConfig;

  // Template 1 (Retro Pixel / Press Start 2P)
  function renderTemplate1(data, totals, symbol) {
    const isCrambled = data.crambled;
    const formattedDate = formatDateDisplay(data.billDate);

    let itemsHtml = data.items.map(item => `
      <tr>
        <td>${multilineHtml(item.description)}</td>
        <td style="text-align: center;">${item.quantity}</td>
        <td style="text-align: right;">${symbol} ${item.itemPrice}</td>
        <td style="text-align: right;">${symbol} ${item.total}</td>
      </tr>
    `).join("");

    return `
      <div id="print-target" class="t1-wrap ${isCrambled ? 'crambled-bg' : ''}">
        ${data.logoUrl ? `
          <div class="t1-topLogo">
            <img src="${data.logoUrl}" class="t1-logo" alt="logo" />
          </div>
        ` : ''}
        <p class="t1-top">WELCOME!!!</p>
        ${data.cinSelected === "2" && data.cin ? `
          <p class="t1-top" style="margin: 4px;"><span>GST No ${data.cin}</span></p>
        ` : ''}
        <p class="t1-top" style="font-size: 12px !important; font-weight: bold;">${data.restaurantName || "Restaurant Name"}</p>
        <p class="t1-top">${multilineHtml(data.restaurantAddress || "Restaurant Address")}</p>
        <p class="t1-top" style="margin-top: 6px; margin-bottom: 8px;">Original Receipt</p>

        <div class="t1-table-element">
          <p style="margin: 4px 0;">Date: ${formattedDate}</p>
          <p style="margin: 4px 0;">Time: ${data.billTime}</p>
        </div>
        <div class="t1-table-element">
          <p style="margin: 4px 0;">Customer: ${data.customerName || "Customer Name"}</p>
        </div>
        <div class="t1-table-element">
          <p style="margin: 4px 0;">Table: #${data.tableNo}</p>
        </div>
        <div class="t1-table1">
          <div class="t1-table-element">
            <p style="margin: 4px 0;">Receipt No.: ${data.invoiceId}</p>
          </div>
        </div>

        <table class="t1-table">
          <thead>
            <tr style="border-bottom: 1px dashed #000; padding-bottom: 4px;">
              <th style="text-align: left; padding: 4px 0;">Item</th>
              <th style="text-align: center; padding: 4px 0;">Qty</th>
              <th style="text-align: right; padding: 4px 0;">Price</th>
              <th style="text-align: right; padding: 4px 0;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>

        <div class="t1-table-element" style="margin-top: 14px;">
          <p style="margin-left: auto;">Sub Total: ${symbol} ${totals.subtotal.toFixed(0)}</p>
        </div>
        <div class="t1-table-element" style="margin-top: 4px;">
          <p style="margin-left: auto;">CGST: ${totals.cgstRate}% ${symbol} ${totals.cgstAmount.toFixed(2)}</p>
        </div>
        <div class="t1-table-element" style="margin-top: 4px;">
          <p style="margin-left: auto;">SGST: ${totals.sgstRate}% ${symbol} ${totals.sgstAmount.toFixed(2)}</p>
        </div>
        <div class="t1-table-element" style="margin-top: 6px; border-top: 1px dashed #000; padding-top: 6px;">
          <p style="margin-left: auto; font-size: 11px; font-weight: bold;">TOTAL: ${symbol} ${totals.grandTotal.toFixed(0)}</p>
        </div>

        <div class="t1-bottom" style="margin-top: 16px;">
          <p style="margin: 4px 0;">Paid By: ${data.paymentMethod}</p>
          ${data.transId ? `<p style="margin: 4px 0; font-size: 8px;">Txn ID: ${data.transId}</p>` : ''}
          <p style="margin: 6px 0;">***THANK YOU***</p>
          <p style="margin: 4px 0;">HAVE A NICE DAY</p>
        </div>
      </div>
    `;
  }

  // Template 2 (Modern POS / Clean thermal)
  function renderTemplate2(data, totals, symbol) {
    const isCrambled = data.crambled;
    const formattedDate = formatDateDisplay(data.billDate);

    let itemsHtml = data.items.map(item => `
      <tr>
        <td>${multilineHtml(item.description)}</td>
        <td>${symbol} ${item.itemPrice}</td>
        <td style="text-align: center;">${item.quantity}</td>
        <td style="text-align: right;">${symbol} ${item.total}</td>
      </tr>
    `).join("");

    return `
      <div id="print-target" class="t2-wrap ${isCrambled ? 'crambled-bg' : ''}">
        <div class="t2-invoice-top">
          ${data.logoUrl ? `
            <div class="t2-company-logo">
              <img src="${data.logoUrl}" class="t2-logo" alt="logo" />
            </div>
          ` : ''}
          <div class="t2-company-name">${data.restaurantName || "Restaurant Name"}</div>
          <div class="t2-company-address">${multilineHtml(data.restaurantAddress || "Restaurant Address")}</div>
          ${data.cinSelected === "2" && data.cin ? `
            <div class="t2-company-address" style="margin-top: 2px;">GST No ${data.cin}</div>
          ` : ''}
        </div>

        <div class="t2-invoice-body">
          <div class="t2-invoice-heading">
            <span>Receipt</span>
          </div>

          <ul class="t2-list">
            <li>
              <div class="t2-list-title">Name:</div>
              <div class="t2-list-desc">${data.customerName || "Customer Name"}</div>
            </li>
            <li class="t2-text-right">
              <div class="t2-list-title">Invoice No:</div>
              <div class="t2-list-desc">${data.invoiceId}</div>
            </li>
            <li>
              <div class="t2-list-title">Table:</div>
              <div class="t2-list-desc">#${data.tableNo}</div>
            </li>
            <li class="t2-text-right">
              <div class="t2-list-title">Date:</div>
              <div class="t2-list-desc">${formattedDate}</div>
            </li>
          </ul>

          <table class="t2-invoice-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th style="text-align: center;">Qty</th>
                <th style="text-align: right;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <div class="t2-bill-list">
            <div class="t2-bill-list-in">
              <div class="t2-bill-title">Sub-Total:</div>
              <div class="t2-bill-value">${symbol} ${totals.subtotal.toFixed(2)}</div>
            </div>
            <div class="t2-bill-list-in">
              <div class="t2-bill-title">CGST:</div>
              <div class="t2-bill-value">${totals.cgstRate}% (${symbol} ${totals.cgstAmount.toFixed(2)})</div>
            </div>
            <div class="t2-bill-list-in">
              <div class="t2-bill-title">SGST:</div>
              <div class="t2-bill-value">${totals.sgstRate}% (${symbol} ${totals.sgstAmount.toFixed(2)})</div>
            </div>
            <div class="t2-invoice-seperator"></div>
            <div class="t2-bill-list-in" style="font-weight: 700; font-size: 13px;">
              <div class="t2-bill-title" style="color: #111;">Mode: ${data.paymentMethod}</div>
              <div class="t2-bill-value">Total: ${symbol} ${totals.grandTotal.toFixed(2)}</div>
            </div>
          </div>

          <div class="t2-sample-text">
            ${data.transId ? `Txn ID: ${data.transId}<br/>` : ''}
            **SAVE PAPER SAVE NATURE !!<br/>
            Time: ${data.billTime}
          </div>
        </div>
      </div>
    `;
  }

  // Template 3 (Courier New / Typewriter receipt)
  function renderTemplate3(data, totals, symbol) {
    const isCrambled = data.crambled;
    const formattedDate = formatDateDisplay(data.billDate);

    let itemsHtml = data.items.map(item => `
      <div class="t3-item">
        <span style="flex: 2;">${multilineHtml(item.description)}</span>
        <span style="flex: 1; text-align: center;">${item.quantity}</span>
        <span style="flex: 1; text-align: right;">${symbol} ${item.itemPrice}</span>
        <span style="flex: 1; text-align: right;">${symbol} ${item.total}</span>
      </div>
    `).join("");

    return `
      <div id="print-target" class="t3-wrap ${isCrambled ? 'crambled-bg' : ''}">
        ${data.logoUrl ? `
          <div class="t3-topLogo">
            <img src="${data.logoUrl}" class="t3-logo" alt="logo" />
          </div>
        ` : ''}
        <div class="t3-business-name">${data.restaurantName || "Restaurant Name"}</div>
        <div class="t3-address">${multilineHtml(data.restaurantAddress || "Restaurant Address")}</div>
        ${data.cinSelected === "2" && data.cin ? `
          <p class="t3-top">GST No: ${data.cin}</p>
        ` : ''}

        <div class="t3-divider"></div>

        <div class="t3-items">
          <div class="t3-item header">
            <span style="flex: 2;">Item</span>
            <span style="flex: 1; text-align: center;">Qty</span>
            <span style="flex: 1; text-align: right;">Price</span>
            <span style="flex: 1; text-align: right;">Subtotal</span>
          </div>
          ${itemsHtml}
        </div>

        <div class="t3-divider"></div>

        <div class="t3-summary">
          <div class="t3-item">
            <span>Sub Total</span>
            <span>${symbol} ${totals.subtotal.toFixed(2)}</span>
          </div>
          <div class="t3-taxitem">
            <p style="margin-bottom: 2px;">CGST: ${totals.cgstRate}% &nbsp; ${symbol} ${totals.cgstAmount.toFixed(2)}</p>
            <p>SGST: ${totals.sgstRate}% &nbsp; ${symbol} ${totals.sgstAmount.toFixed(2)}</p>
          </div>
        </div>

        <div class="t3-divider"></div>

        <div class="t3-total-section">
          <strong>TOTAL</strong>
          <strong>${symbol} ${totals.grandTotal.toFixed(2)}</strong>
        </div>

        <div class="t3-divider"></div>

        <p class="t3-paid">Paid By: <span>${data.paymentMethod}</span></p>

        <p class="t3-meta">
          ${formattedDate} : ${data.billTime}<br/>
          Receipt No: ${data.invoiceId}<br/>
          ${data.transId ? `Txn ID: ${data.transId}<br/>` : ''}
          Table No: ${data.tableNo}<br/>
          Customer : ${data.customerName || "Customer Name"}
        </p>

        <p class="t3-thankyou">
          SAVE PAPER SAVE NATURE !!<br/>
          Thank You For Supporting<br/>
          Local Business!
        </p>
      </div>
    `;
  }

  // Template 4 (Standard 80mm POS Thermal Slip)
  function renderTemplate4(data, totals, symbol) {
    const isCrambled = data.crambled;
    const formattedDate = formatDateDisplay(data.billDate);

    let itemsHtml = data.items.map(item => `
      <div class="t4-item">
        <span class="t4-col-desc">${multilineHtml(item.description)}</span>
        <span class="t4-col-qty">${item.quantity}</span>
        <span class="t4-col-rate">${Number(item.itemPrice).toFixed(2)}</span>
        <span class="t4-col-amount">${Number(item.total).toFixed(2)}</span>
      </div>
    `).join("");

    return `
      <div id="print-target" class="t4-wrap ${isCrambled ? 'crambled-bg' : ''}">
        ${data.logoUrl ? `
          <div class="t4-topLogo">
            <img src="${data.logoUrl}" class="t4-logo" alt="logo" />
          </div>
        ` : ''}
        <div class="t4-business-name">${data.restaurantName || "Restaurant Name"}</div>
        <div class="t4-address">${multilineHtml(data.restaurantAddress || "Restaurant Address")}</div>
        ${data.cinSelected === "2" && data.cin ? `
          <div class="t4-meta-center">GSTIN: ${data.cin}</div>
        ` : ''}
        <div class="t4-meta-center">TAX INVOICE</div>

        <div class="t4-divider compact"></div>

        <div class="t4-meta-row">
          <span>BILL NO: ${data.invoiceId}</span>
          <span>DATE: ${formattedDate}</span>
        </div>
        <div class="t4-meta-row">
          <span>CUST: ${data.customerName || "CUSTOMER"}</span>
          <span>TABLE: ${data.tableNo}</span>
        </div>

        <div class="t4-divider"></div>

        <div class="t4-items">
          <div class="t4-item header">
            <span class="t4-col-desc">DESCRIPTION</span>
            <span class="t4-col-qty">QTY</span>
            <span class="t4-col-rate">RATE</span>
            <span class="t4-col-amount">AMOUNT</span>
          </div>
          <div class="t4-divider compact"></div>
          ${itemsHtml}
        </div>

        <div class="t4-divider"></div>

        <div class="t4-summary">
          <div class="t4-summary-row">
            <span>SUB TOTAL</span>
            <span>${symbol} ${totals.subtotal.toFixed(2)}</span>
          </div>
          <div class="t4-summary-row">
            <span>CGST @ ${totals.cgstRate}%</span>
            <span>${symbol} ${totals.cgstAmount.toFixed(2)}</span>
          </div>
          <div class="t4-summary-row">
            <span>SGST @ ${totals.sgstRate}%</span>
            <span>${symbol} ${totals.sgstAmount.toFixed(2)}</span>
          </div>
          <div class="t4-summary-row t4-rounded">
            <span>( + ) PETC ROUNDED</span>
          </div>
        </div>

        <div class="t4-divider"></div>

        <div class="t4-total-section">
          <strong>TOTAL</strong>
          <strong>${symbol} ${totals.grandTotal.toFixed(2)}</strong>
        </div>

        <div class="t4-divider"></div>

        <p class="t4-tax-footnote">ABOVE PRICES INCLUDE TAXES</p>

        <div class="t4-gst-total">
          <div class="t4-summary-row">
            <span>TOTAL GST</span>
            <span>${symbol} ${totals.taxableAmount.toFixed(2)}</span>
          </div>
          <div class="t4-summary-row">
            <span>NON-TAXABLE</span>
            <span>${symbol} 0.00</span>
          </div>
        </div>

        <div class="t4-divider"></div>

        <p class="t4-paid">PAID BY: <span>${data.paymentMethod.toUpperCase()}</span></p>
        ${data.transId ? `<p class="t4-tax-footnote" style="margin-top: 2px;">TXN REF: ${data.transId}</p>` : ''}
        <p class="t4-thankyou">THANKS FOR YOUR VISIT! HAPPY JOURNEY</p>
        <p class="t4-receipt-time">${data.billTime || "--:--"}</p>
      </div>
    `;
  }

  return {
    renderTemplate1,
    renderTemplate2,
    renderTemplate3,
    renderTemplate4
  };
})();
