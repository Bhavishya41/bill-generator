/**
 * High-Precision Zero-Clipping PDF Generation Engine
 */

window.BillPDF = (() => {
  const generatePDF = async (state, validateForm, showToast, updateLivePreview) => {
    if (!validateForm()) return;

    const target = document.getElementById("print-target") || document.querySelector(".m1-bill, .m2-sheet, .dm-roll, .b1-slip, .b2-card, .b3-receipt, .t1-wrap, .t2-wrap, .t3-wrap, .t4-wrap");
    if (!target) return;

    // Grab the actual receipt card if target is an outer flex container
    const receiptCard = target.querySelector(".m1-bill, .m2-sheet, .dm-roll, .b1-slip, .b2-card, .b3-receipt, .t1-wrap, .t2-wrap, .t3-wrap, .t4-wrap") || target;

    // Identify authentic canonical designed width
    let targetWidth = 400;
    if (receiptCard.classList.contains("m1-bill") || receiptCard.classList.contains("m2-sheet") || receiptCard.classList.contains("b3-receipt")) {
      targetWidth = 450;
    } else if (receiptCard.classList.contains("b2-card")) {
      targetWidth = 420;
    } else if (receiptCard.classList.contains("dm-roll") || receiptCard.classList.contains("b1-slip") || receiptCard.classList.contains("t4-wrap")) {
      targetWidth = 302;
    } else if (receiptCard.classList.contains("t3-wrap")) {
      targetWidth = 360;
    } else if (receiptCard.classList.contains("t1-wrap") || receiptCard.classList.contains("t2-wrap")) {
      targetWidth = 400;
    } else {
      targetWidth = Math.max(receiptCard.scrollWidth, receiptCard.offsetWidth, 400);
    }

    const btn = document.getElementById("btn-generate-pdf");
    const originalText = btn ? btn.innerHTML : "Download PDF";
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `<span style="display:inline-block; animation: spin 1s linear infinite;">⏳</span> Generating PDF...`;
    }

    let sandbox = null;
    try {
      // 1. Ensure all web fonts are loaded prior to rasterization
      if (document.fonts) {
        await document.fonts.ready;
      }

      // 2. Create an isolated off-screen sandbox element positioned at top: 0, left: 0 behind page
      // This guarantees the capture has full desktop geometry without mobile viewport squishing or horizontal shift!
      sandbox = document.createElement("div");
      sandbox.id = "receipt-pdf-render-sandbox";
      sandbox.style.position = "fixed";
      sandbox.style.left = "0px";
      sandbox.style.top = "0px";
      sandbox.style.width = targetWidth + "px";
      sandbox.style.minWidth = targetWidth + "px";
      sandbox.style.maxWidth = targetWidth + "px";
      sandbox.style.margin = "0";
      sandbox.style.padding = "0";
      sandbox.style.zIndex = "-999999";
      sandbox.style.pointerEvents = "none";
      sandbox.style.visibility = "visible";
      sandbox.style.opacity = "1";
      sandbox.style.background = "#ffffff";
      sandbox.style.transform = "none";
      sandbox.style.boxShadow = "none";

      const clone = receiptCard.cloneNode(true);
      clone.removeAttribute("id");
      clone.style.width = targetWidth + "px";
      clone.style.minWidth = targetWidth + "px";
      clone.style.maxWidth = targetWidth + "px";
      clone.style.margin = "0";
      clone.style.boxSizing = "border-box";
      clone.style.transform = "none";
      clone.style.boxShadow = "none";
      clone.style.display = "block";

      sandbox.appendChild(clone);
      document.body.appendChild(sandbox);

      // Force measure of natural height in unconstrained environment
      const targetHeight = Math.ceil(clone.scrollHeight || clone.offsetHeight);

      const scale = 3; // Crisp 300 DPI high resolution
      const canvas = await html2canvas(clone, {
        scale: scale,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: clone.classList.contains("crambled-bg") ? null : "#ffffff",
        scrollX: 0,
        scrollY: 0,
        x: 0,
        y: 0,
        width: targetWidth,
        height: targetHeight,
        windowWidth: targetWidth,
        windowHeight: targetHeight
      });

      // Remove the off-screen sandbox immediately after capture
      sandbox.remove();
      sandbox = null;

      const imgData = canvas.toDataURL("image/png");

      // Convert pixel dimensions directly to PDF points (1 px = 0.75 pt)
      const widthPt = targetWidth * 0.75;
      const heightPt = targetHeight * 0.75;

      const jsPDFClass = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
      if (!jsPDFClass) {
        throw new Error("jsPDF library not available");
      }

      // Create custom-sized PDF matching exact continuous roll receipt dimensions
      const pdf = new jsPDFClass({
        orientation: widthPt > heightPt ? "landscape" : "portrait",
        unit: "pt",
        format: [widthPt, heightPt]
      });

      // Add image occupying exactly 100% of the page size (0, 0, widthPt, heightPt)
      pdf.addImage(imgData, "PNG", 0, 0, widthPt, heightPt, undefined, "FAST");

      const fileName = `${(state.downloadFileName || "bill-receipt").trim()}.pdf`;
      pdf.save(fileName);

      // Auto-randomize invoiceId, transactionId, and tableNo for the next bill
      state.invoiceId = Math.floor(1000 + 9000 * Math.random()).toString();
      state.transId = "TXN" + Math.floor(10000000 + 90000000 * Math.random()).toString();
      if (state.tableNo) {
        state.tableNo = Math.floor(10 + 90 * Math.random()).toString();
      }

      const syncVal = (id, val) => {
        const el = document.getElementById(id);
        if (el && val !== undefined) el.value = val;
      };
      syncVal("invoiceId", state.invoiceId);
      syncVal("transId", state.transId);
      syncVal("tableNo", state.tableNo);

      updateLivePreview();

      showToast("PDF downloaded successfully!");
    } catch (err) {
      console.error("PDF generation failed:", err);
      showToast("Direct PDF export failed. Opening print dialog...", true);
      window.print();
    } finally {
      if (sandbox) {
        sandbox.remove();
        sandbox = null;
      }
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = originalText;
      }
    }
  };

  const printBill = (validateForm) => {
    if (!validateForm()) return;
    window.print();
  };

  return {
    generatePDF,
    printBill
  };
})();
