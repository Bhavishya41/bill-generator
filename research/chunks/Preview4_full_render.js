__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "div",
    {
      ref: "posBill",
      class: [
        "bill-content",
        { "restaurant-bill3-crumpled-bg": _vm.crambledFlag },
      ],
    },
    [
      _c("div", { staticClass: "topLogo" }, [
        _vm.data.logo_url
          ? _c("img", {
              staticClass: "logo",
              attrs: { src: _vm.data.logo_url, alt: "logo" },
            })
          : _vm._e(),
      ]),
      _c("h2", { staticClass: "business-name" }, [
        _vm._v(_vm._s(_vm.data && _vm.data.rest_name)),
      ]),
      _c("p", {
        staticClass: "address",
        domProps: {
          innerHTML: _vm._s(
            _vm.multilineHtml(_vm.data && _vm.data.rest_address)
          ),
        },
      }),
      _vm.data && _vm.data.cinSelected === "2"
        ? _c("p", { staticClass: "meta-center" }, [
            _vm._v("GSTIN: " + _vm._s(_vm.data && _vm.data.cin)),
          ])
        : _vm._e(),
      _vm.data && _vm.data.invoice_id
        ? _c("p", { staticClass: "meta-center" }, [
            _vm._v("BILL NO: " + _vm._s(_vm.data && _vm.data.invoice_id)),
          ])
        : _vm._e(),
      _c("div", { staticClass: "divider" }),
      _c("div", { staticClass: "meta-row" }, [
        _c("span", [
          _vm._v(
            "TABLE: " +
              _vm._s(_vm.data && _vm.data.table_no ? _vm.data.table_no : "--")
          ),
        ]),
        _c("span", [_vm._v("DATE: " + _vm._s(_vm.getFormattedDate))]),
      ]),
      _c("div", { staticClass: "meta-row" }, [
        _c("span", [
          _vm._v(
            "CUST: " +
              _vm._s(
                _vm.data && _vm.data.customer_name
                  ? _vm.data.customer_name
                  : "WALK-IN"
              )
          ),
        ]),
        _c("span", [
          _vm._v(
            "TIME: " +
              _vm._s(_vm.data && _vm.data.time ? _vm.data.time : "--:--")
          ),
        ]),
      ]),
      _c("div", { staticClass: "divider" }),
      _c(
        "div",
        { staticClass: "items" },
        [
          _vm._m(0),
          _c("div", { staticClass: "divider compact" }),
          _vm._l(_vm.itemList, function (item, index) {
            return _c("div", { key: index, staticClass: "item" }, [
              _c("span", {
                staticClass: "col-desc",
                domProps: {
                  innerHTML: _vm._s(_vm.multilineHtml(item.description)),
                },
              }),
              _c("span", { staticClass: "col-qty" }, [
                _vm._v(_vm._s(_vm.formatValue(item.quantity))),
              ]),
              _c("span", { staticClass: "col-rate" }, [
                _vm._v(_vm._s(_vm.formatAmount(item.item_price))),
              ]),
              _c("span", { staticClass: "col-amount" }, [
                _vm._v(_vm._s(_vm.formatAmount(item.total))),
              ]),
            ])
          }),
        ],
        2
      ),
      _c("div", { staticClass: "divider" }),
      _c("div", { staticClass: "summary" }, [
        _c("div", { staticClass: "summary-row" }, [
          _c("span", [_vm._v("SUB TOTAL")]),
          _c("span", [
            _vm._v(
              _vm._s(_vm.currencySymbol) +
                " " +
                _vm._s(_vm.formatAmount(_vm.data && _vm.data.totalamount))
            ),
          ]),
        ]),
        _c("div", { staticClass: "summary-row" }, [
          _c("span", [
            _vm._v(
              "CGST @ " +
                _vm._s(_vm.data && _vm.data.cgst ? _vm.data.cgst : 0) +
                "%"
            ),
          ]),
          _c("span", [
            _vm._v(
              _vm._s(_vm.currencySymbol) +
                " " +
                _vm._s(_vm.formatAmount(_vm.halfTaxAmount))
            ),
          ]),
        ]),
        _c("div", { staticClass: "summary-row" }, [
          _c("span", [
            _vm._v(
              "SGST @ " +
                _vm._s(_vm.data && _vm.data.sgst ? _vm.data.sgst : 0) +
                "%"
            ),
          ]),
          _c("span", [
            _vm._v(
              _vm._s(_vm.currencySymbol) +
                " " +
                _vm._s(_vm.formatAmount(_vm.halfTaxAmount))
            ),
          ]),
        ]),
        _vm._m(1),
      ]),
      _c("div", { staticClass: "divider" }),
      _c("div", { staticClass: "total-section" }, [
        _c("strong", [_vm._v("TOTAL")]),
        _c("strong", [
          _vm._v(
            _vm._s(_vm.currencySymbol) +
              " " +
              _vm._s(_vm.formatAmount(_vm.grandTotal))
          ),
        ]),
      ]),
      _c("div", { staticClass: "divider" }),
      _c("p", { staticClass: "tax-footnote" }, [
        _vm._v("ABOVE PRICES INCLUDE TAXES"),
      ]),
      _c("div", { staticClass: "gst-total" }, [
        _c("div", { staticClass: "summary-row" }, [
          _c("span", [_vm._v("TOTAL GST")]),
          _c("span", [
            _vm._v(
              _vm._s(_vm.currencySymbol) +
                " " +
                _vm._s(_vm.formatAmount(_vm.data && _vm.data.taxableAmount))
            ),
          ]),
        ]),
        _c("div", { staticClass: "summary-row" }, [
          _c("span", [_vm._v("NON-TAXABLE")]),
          _c("span", [_vm._v(_vm._s(_vm.currencySymbol) + " 0.00")]),
        ]),
      ]),
      _c("div", { staticClass: "divider" }),
      _c("p", { staticClass: "paid" }, [
        _vm._v("PAID BY: "),
        _c("span", [
          _vm._v(
            _vm._s(
              _vm.data && _vm.data.payment_method
                ? _vm.data.payment_method
                : "CASH"
            )
          ),
        ]),
      ]),
      _c("p", { staticClass: "thankyou" }, [
        _vm._v("THANKS FOR YOUR VISIT! HAPPY JOURNEY"),
      ]),
      _c("p", { staticClass: "receipt-time" }, [
        _vm._v(
          " " +
            _vm._s(_vm.data && _vm.data.time ? _vm.data.time : "--:--") +
            " "
        ),
      ]),
    ]
  )
}
var staticRenderFns = [
  function () {
    var _vm = this
    var _h = _vm.$createElement
    var _c = _vm._self._c || _h
    return _c("div", { staticClass: "item header" }, [
      _c("span", { staticClass: "col-desc" }, [_vm._v("DESCRIPTION")]),
      _c("span", { staticClass: "col-qty" }, [_vm._v("QTY")]),
      _c("span", { staticClass: "col-rate" }, [_vm._v("RATE")]),
      _c("span", { staticClass: "col-amount" }, [_vm._v("AMOUNT")]),
    ])
  },
  function () {
    var _vm = this
    var _h = _vm.$createElement
    var _c = _vm._self._c || _h
    return _c("div", { staticClass: "summary-row rounded" }, [
      _c("span", [_vm._v("( + ) PETC ROUNDED")]),
    ])
  },
]
render._withStripped = true



