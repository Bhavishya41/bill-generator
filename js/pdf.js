/**
 * High-Precision Zero-Clipping PDF Generation Engine
 */

window.BillPDF = (() => {
  const generatePDF = async (state, validateForm, showToast, updateLivePreview) => {
    if (!validateForm()) return;

    const target = document.getElementById("print-target");
    if (!target) return;

    const btn = document.getElementById("btn-generate-pdf");
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span style="display:inline-block; animation: spin 1s linear infinite;">⏳</span> Generating PDF...`;

    try {
      // Ensure all web fonts are loaded prior to rasterization
      if (document.fonts) {
        await document.fonts.ready;
      }

      const scale = 3; // Crisp 300 DPI high resolution

      // Explicit natural width and height
      const rect = target.getBoundingClientRect();
      const naturalWidth = Math.ceil(target.scrollWidth || rect.width || target.offsetWidth);
      const naturalHeight = Math.ceil(target.scrollHeight || rect.height || target.offsetHeight);

      const canvas = await html2canvas(target, {
        scale: scale,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: target.classList.contains("crambled-bg") ? null : "#ffffff",
        scrollX: 0,
        scrollY: 0,
        width: naturalWidth,
        height: naturalHeight,
        windowWidth: 1280,
        onclone: (clonedDoc) => {
          clonedDoc.body.style.margin = "0";
          clonedDoc.body.style.padding = "0";
          const clonedTarget = clonedDoc.getElementById("print-target");
          if (clonedTarget) {
            clonedTarget.style.boxShadow = "none";
            clonedTarget.style.transform = "none";
          }
        }
      });

      const imgData = canvas.toDataURL("image/png");

      // Convert pixel dimensions directly to PDF points (1 px = 0.75 pt)
      const widthPt = (canvas.width / scale) * 0.75;
      const heightPt = (canvas.height / scale) * 0.75;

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

      const fileName = `${(state.downloadFileName || "restaurant-bill").trim()}.pdf`;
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
      btn.disabled = false;
      btn.innerHTML = originalText;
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
