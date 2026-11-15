__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/util */ "./src/util/index.js");
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//


const moment = __webpack_require__(/*! moment */ "./node_modules/moment/moment.js");

/* harmony default export */ __webpack_exports__["default"] = ({
  data() {
    return {
      imageBaseUrl: "https://bill-generator-assets-2.s3.ap-south-1.amazonaws.com"
    };
  },

  props: {
    data: Object
  },
  computed: {
    getFormattedDate() {
      return moment(this.data.date).format('DD MMM YYYY');
    },

    itemList() {
      return this.data && Array.isArray(this.data.items) ? this.data.items : [];
    },

    currencySymbol() {
      return this.data && this.data.currency ? this.data.currency.split("::-")[1].trim() : "Rs";
    },

    halfTaxAmount() {
      const taxAmount = this.data && this.data.taxableAmount ? Number(this.data.taxableAmount) : 0;
      return taxAmount / 2;
    },

    grandTotal() {
      const subTotal = this.data && this.data.totalamount ? Number(this.data.totalamount) : 0;
      const taxAmount = this.data && this.data.taxableAmount ? Number(this.data.taxableAmount) : 0;
      return subTotal + taxAmount;
    },

    crambledFlag() {
      return !!(this.data && this.data.crambled);
    }

  },
  methods: {
    multilineHtml: _util__WEBPACK_IMPORTED_MODULE_0__["multilineHtml"],

    formatAmount(value) {
      const amount = Number(value);
      if (Number.isNaN(amount)) return "0.00";
      return amount.toFixed(2);
    },

    formatValue(value) {
      if (value === undefined || value === null || value === "") return "0";
      return value;
    },

    updatePageSize() {
      this.$nextTick(() => {
        document.fonts.ready.then(() => {
          setTimeout(() => {
            const el = this.$refs.posBill;
            if (!el) return;
            if (!el.children.length) return;
            const elRect = el.getBoundingClientRect(); // Include absolutely positioned direct children; last in-flow child alone
            // underestimates height and causes print overflow â blank second page.

            let maxBottomPx = 0;

            for (const child of el.children) {
              const r = child.getBoundingClientRect();
              maxBottomPx = Math.max(maxBottomPx, r.bottom - elRect.top);
            }

            const contentHeight = Math.ceil(Math.max(maxBottomPx, el.scrollHeight) + 12);
            const widthInches = (elRect.width / 96).toFixed(4);
            const heightInches = (contentHeight / 96).toFixed(4);
            Object(_util__WEBPACK_IMPORTED_MODULE_0__["applyPageStyle"])(`
            @page {
              size: ${widthInches}in ${heightInches}in !important;
              margin: 0 !important;
              padding: 0 !important;
            }
            @media print {
              html, body {
                margin: 0 !important;
                padding: 0 !important;
                width: ${widthInches}in !important;
                height: ${heightInches}in !important;
                overflow: hidden !important;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
              }
              .bill-content {
                height: ${heightInches}in !important;
                overflow: visible !important;
              }
            }
          `);
          }, 100);
        });
      });
    }

  },
  watch: {
    data: {
      deep: true,

      handler() {
        this.updatePageSize();
      }

    }
  },

  mounted() {
    this.updatePageSize();
    this.$nextTick(() => {
      const logo = this.$el.querySelector('.logo');

      if (logo) {
        logo.addEventListener('load', () => this.updatePageSize());
      }
    });
  }

});

