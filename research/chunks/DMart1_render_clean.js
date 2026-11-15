var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "div",
    { staticClass: "wrapper dm-bill-p1", style: _vm.layoutStyleRoot },
    [
      _c("div", { staticClass: "back_color" }, [
        _c(
          "div",
          {
            ref: "dmRollSheet",
            staticClass: "dm__roll",
            style: _vm.layoutStyleBill,
          },
          [
            _c("div", { staticClass: "dm__logo-block" }, [
              _vm.logoUrl
                ? _c("img", {
                    staticClass: "dm__logo-img",
                    attrs: { src: _vm.logoUrl, alt: "" },
                  })
                : _vm._e(),
            ]),
            _c("p", { staticClass: "dm__center dm__bold" }, [
              _vm._v(_vm._s(_vm.rh.brand)),
            ]),
            _c("p", { staticClass: "dm__center dm__bold" }, [
              _vm._v(_vm._s(_vm.rh.company_name)),
            ]),
            _c("div", { staticClass: "dm__rule dm__rule--dash" }),
            _c("p", { staticClass: "dm__center dm__tiny" }, [
              _vm._v("CIN:" + _vm._s(_vm.rh.cin)),
            ]),
            _c("p", { staticClass: "dm__center dm__tiny" }, [
              _vm._v("GSTIN: " + _vm._s(_vm.rh.gstin)),
            ]),
            _c("div", { staticClass: "dm__rule dm__rule--dash" }),
            _c("p", { staticClass: "dm__center dm__bold dm__title" }, [
              _vm._v("TAX INVOICE"),
            ]),
            _c("p", { staticClass: "dm__row" }, [
              _c("span", [_vm._v("Invoice No:")]),
              _c("span", { staticClass: "dm__row-val" }, [
                _vm._v(_vm._s(_vm.inv.invoice_number)),
              ]),
            ]),
            _c("p", { staticClass: "dm__row" }, [
              _c("span", [_vm._v("Invoice Date:")]),
              _c("span", { staticClass: "dm__row-val" }, [
                _vm._v(_vm._s(_vm.inv.invoice_date)),
              ]),
            ]),
            _c("div", { staticClass: "dm__rule dm__rule--dash" }),
            _c("table", { staticClass: "dm__items" }, [
              _vm._m(0),
              _c(
                "tbody",
                _vm._l(_vm.itemTableRows, function (row) {
                  return _c(
                    "tr",
                    {
                      key: row.key,
                      class:
                        row.type === "tax" ? "dm__tax-row" : "dm__item-row",
                    },
                    [
                      row.type === "tax"
                        ? _c(
                            "td",
                            {
                              staticClass: "dm__tax-line",
                              attrs: { colspan: "5" },
                            },
                            [_vm._v(" " + _vm._s(row.taxText) + " ")]
                          )
                        : [
                            _c("td", { staticClass: "dm__c-hsn" }, [
                              _vm._v(_vm._s(row.item.hsn)),
                            ]),
                            _c("td", { staticClass: "dm__c-part" }, [
                              _vm._v(_vm._s(row.item.name)),
                            ]),
                            _c("td", { staticClass: "dm__c-num" }, [
                              _vm._v(_vm._s(row.item.qty)),
                            ]),
                            _c("td", { staticClass: "dm__c-num" }, [
                              _vm._v(_vm._s(_vm.fmtMoney(row.item.rate))),
                            ]),
                            _c("td", { staticClass: "dm__c-num" }, [
                              _vm._v(_vm._s(_vm.fmtMoney(row.item.value))),
                            ]),
                          ],
                    ],
                    2
                  )
                }),
                0
              ),
            ]),
            _c("div", { staticClass: "dm__rule dm__rule--dash" }),
            _c("p", { staticClass: "dm__summary-line" }, [
              _c("span", { staticClass: "dm__bold" }, [
                _vm._v("Items:" + _vm._s(_vm.summary.total_items)),
              ]),
              _c("span", { staticClass: "dm__bold" }, [
                _vm._v("Qty:" + _vm._s(_vm.summary.total_qty)),
              ]),
              _c("span", { staticClass: "dm__bold" }, [
                _vm._v(
                  "Amt: " + _vm._s(_vm.fmtMoney(_vm.summary.total_amount))
                ),
              ]),
            ]),
            _c("div", { staticClass: "dm__rule dm__rule--dash" }),
            _c("p", { staticClass: "dm__savings" }, [
              _vm._v(
                " YOUR SAVINGS: " +
                  _vm._s(_vm.sym) +
                  _vm._s(_vm.fmtMoney(_vm.summary.total_savings_mrp)) +
                  " (on MRP) "
              ),
            ]),
            _c("div", { staticClass: "dm__rule dm__rule--dash" }),
            _c("p", { staticClass: "dm__center dm__gst-head" }, [
              _vm._v(
                "<--- GST Breakup Details ---> (Amount in " +
                  _vm._s(_vm.sym) +
                  ")"
              ),
            ]),
            _c("table", { staticClass: "dm__gst" }, [
              _vm._m(1),
              _c(
                "tbody",
                _vm._l(_vm.gstRows, function (row, gidx) {
                  return _c(
                    "tr",
                    {
                      key: gidx,
                      class: { "dm__gst-total": _vm.isTotalInd(row.gst_ind) },
                    },
                    [
                      _c("td", [_vm._v(_vm._s(row.gst_ind))]),
                      _c("td", { staticClass: "dm__tar" }, [
                        _vm._v(_vm._s(_vm.fmtMoneyOrDash(row.taxable_amt))),
                      ]),
                      _c("td", { staticClass: "dm__tar" }, [
                        _vm._v(_vm._s(_vm.fmtMoneyOrDash(row.cgst))),
                      ]),
                      _c("td", { staticClass: "dm__tar" }, [
                        _vm._v(_vm._s(_vm.fmtMoneyOrDash(row.sgst))),
                      ]),
                      _c("td", { staticClass: "dm__tar" }, [
                        _vm._v(_vm._s(_vm.fmtCess(row.cess))),
                      ]),
                      _c("td", { staticClass: "dm__tar" }, [
                        _vm._v(_vm._s(_vm.fmtMoneyOrDash(row.total_amt))),
                      ]),
                    ]
                  )
                }),
                0
              ),
            ]),
            _c("div", { staticClass: "dm__rule dm__rule--dash" }),
            _c("p", { staticClass: "dm__center dm__bold dm__section" }, [
              _vm._v("ORDER DETAILS"),
            ]),
            _c("p", { staticClass: "dm__row" }, [
              _c("span", [_vm._v("Order Number")]),
              _c("span", { staticClass: "dm__row-val" }, [
                _vm._v(_vm._s(_vm.od.order_number)),
              ]),
            ]),
            _c("p", { staticClass: "dm__row" }, [
              _c("span", [_vm._v("Order Date")]),
              _c("span", { staticClass: "dm__row-val" }, [
                _vm._v(_vm._s(_vm.od.order_date)),
              ]),
            ]),
            _c("p", [_vm._v("Delivery Date: " + _vm._s(_vm.od.delivery_date))]),
            _c("p", [_vm._v("Delivery Time: " + _vm._s(_vm.od.delivery_time))]),
            _c("p", [_vm._v("Payment Mode: " + _vm._s(_vm.od.payment_mode))]),
            _c("div", { staticClass: "dm__rule dm__rule--dash" }),
            _c("p", { staticClass: "dm__center dm__bold dm__section" }, [
              _vm._v("CUSTOMER & DELIVERY DETAILS"),
            ]),
            _c("p", [_vm._v("Customer Name: " + _vm._s(_vm.cd.customer_name))]),
            _c("p", [_vm._v("Mobile Number: " + _vm._s(_vm.cd.mobile_number))]),
            _c("p", [_vm._v("Delivery Mode: " + _vm._s(_vm.cd.delivery_mode))]),
            _c("p", { staticClass: "dm__multiline" }, [
              _c("span", { staticClass: "dm__label-inline" }, [
                _vm._v("Self Pick Up Point Address:"),
              ]),
              _c("span", {
                domProps: {
                  innerHTML: _vm._s(_vm.multilineHtml(_vm.cd.pickup_address)),
                },
              }),
            ]),
            _c("p", [_vm._v("FSSAI NO: " + _vm._s(_vm.cd.fssai_no))]),
            _c("div", { staticClass: "dm__rule dm__rule--dash" }),
            _c("p", { staticClass: "dm__center dm__bold" }, [
              _vm._v(_vm._s(_vm.pf.instruction)),
            ]),
            _c("p", { staticClass: "dm__center dm__pay-amt" }, [
              _vm._v(
                " " +
                  _vm._s(_vm.sym) +
                  _vm._s(_vm.fmtMoney(_vm.pf.amount_to_collect)) +
                  " to be collected at the time of delivery "
              ),
            ]),
            _c("div", { staticClass: "dm__rule dm__rule--dash" }),
            _vm.rf.terms_url
              ? _c("div", { staticClass: "dm__tiny dm__center" }, [
                  _vm._v(_vm._s(_vm.rf.terms_url)),
                ])
              : _vm._e(),
            _vm.rf.customer_care_email
              ? _c("p", { staticClass: "dm__tiny dm__center" }, [
                  _vm._v(_vm._s(_vm.rf.customer_care_email)),
                ])
              : _vm._e(),
            _vm.rf.phone
              ? _c("p", { staticClass: "dm__tiny dm__center" }, [
                  _vm._v(_vm._s(_vm.rf.phone)),
                ])
              : _vm._e(),
            _c("p", { staticClass: "dm__tiny dm__center" }, [
              _vm._v(
                _vm._s(
                  _vm.rf.computer_generated_note ||
                    "This is computer generated invoice."
                )
              ),
            ]),
            _c("div", { staticClass: "dm__rule dm__rule--solid" }),
            _vm.rf.company_address
              ? _c("p", {
                  staticClass: "dm__footer-addr",
                  domProps: {
                    innerHTML: _vm._s(
                      _vm.multilineHtml(_vm.rf.company_address)
                    ),
                  },
                })
              : _vm._e(),
            _vm.rf.footer_fssai
              ? _c("p", { staticClass: "dm__tiny dm__center" }, [
                  _vm._v("FSSAI NO: " + _vm._s(_vm.rf.footer_fssai)),
                ])
              : _vm._e(),
          ]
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
    return _c("thead", [
      _c("tr", [
        _c("th", { staticClass: "dm__c-hsn" }, [_vm._v("HSN")]),
        _c("th", { staticClass: "dm__c-part" }, [_vm._v("Particulars")]),
        _c("th", { staticClass: "dm__c-num" }, [_vm._v("Qty")]),
        _c("th", { staticClass: "dm__c-num" }, [_vm._v("Rate")]),
        _c("th", { staticClass: "dm__c-num" }, [_vm._v("Value")]),
      ]),
    ])
  },
  function () {
    var _vm = this
    var _h = _vm.$createElement
    var _c = _vm._self._c || _h
    return _c("thead", [
      _c("tr", [
        _c("th", [_vm._v("GST IND")]),
        _c("th", { staticClass: "dm__tar" }, [_vm._v("Taxable Amt")]),
        _c("th", { staticClass: "dm__tar" }, [_vm._v("CGST")]),
        _c("th", { staticClass: "dm__tar" }, [_vm._v("SGST")]),
        _c("th", { staticClass: "dm__tar" }, [_vm._v("CESS")]),
        _c("th", { staticClass: "dm__tar" }, [_vm._v("Total Amt")]),
      ]),
    ])
  },
]
render._withStripped = true



