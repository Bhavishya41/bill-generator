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
        "tm_pos_invoice_wrap",
        { "restaurant-bill-2-crumpled-bg": _vm.crambledFlag },
      ],
    },
    [
      _c("div", { staticClass: "tm_pos_invoice_top" }, [
        _c("div", { staticClass: "tm_pos_company_logo" }, [
          _vm.data.logo_url
            ? _c("img", {
                staticClass: "logo",
                attrs: { src: _vm.data.logo_url, alt: "logo" },
              })
            : _vm._e(),
        ]),
        _c("div", { staticClass: "tm_pos_company_name" }, [
          _vm._v(_vm._s(_vm.data && _vm.data.rest_name)),
        ]),
        _c("div", {
          staticClass: "tm_pos_company_address",
          domProps: {
            innerHTML: _vm._s(
              _vm.multilineHtml(_vm.data && _vm.data.rest_address)
            ),
          },
        }),
        _vm.data && _vm.data.cinSelected !== "1"
          ? _c("div", { staticClass: "tm_pos_company_address" }, [
              _vm.data && _vm.data.cinSelected === "2"
                ? _c("span", [
                    _vm._v(" GST No " + _vm._s(_vm.data && _vm.data.cin) + " "),
                  ])
                : _vm._e(),
            ])
          : _vm._e(),
      ]),
      _c("div", { staticClass: "tm_pos_invoice_body" }, [
        _vm._m(0),
        _c("ul", { staticClass: "tm_list tm_style1" }, [
          _c("li", [
            _c("div", { staticClass: "tm_list_title" }, [_vm._v("Name:")]),
            _c("div", { staticClass: "tm_list_desc" }, [
              _vm._v(_vm._s(_vm.data && _vm.data.customer_name)),
            ]),
          ]),
          _c("li", { staticClass: "text-right" }, [
            _c("div", { staticClass: "tm_list_title" }, [
              _vm._v("Invoice No:"),
            ]),
            _c("div", { staticClass: "tm_list_desc" }, [
              _vm._v(_vm._s(_vm.data && _vm.data.invoice_id)),
            ]),
          ]),
          _c("li", [
            _c("div", { staticClass: "tm_list_title" }, [_vm._v("Table:")]),
            _c("div", { staticClass: "tm_list_desc" }, [
              _vm._v("#" + _vm._s(_vm.data && _vm.data.table_no)),
            ]),
          ]),
          _c("li", { staticClass: "text-right" }, [
            _c("div", { staticClass: "tm_list_title" }, [_vm._v("Date:")]),
            _c("div", { staticClass: "tm_list_desc" }, [
              _vm._v(" " + _vm._s(_vm.getFormattedDate)),
            ]),
          ]),
        ]),
        _c("table", { staticClass: "tm_pos_invoice_table" }, [
          _vm._m(1),
          _c(
            "tbody",
            _vm._l(_vm.data.items, function (item, index) {
              return _c("tr", { key: index }, [
                _c("td", {
                  domProps: {
                    innerHTML: _vm._s(_vm.multilineHtml(item.description)),
                  },
                }),
                _c("td", [
                  _vm._v(
                    _vm._s(
                      _vm.data &&
                        _vm.data.currency &&
                        _vm.data.currency.split("::-")[1].trim()
                    ) +
                      " " +
                      _vm._s(item.item_price)
                  ),
                ]),
                _c("td", [_vm._v(_vm._s(item.quantity))]),
                _c("td", [
                  _vm._v(
                    _vm._s(
                      _vm.data &&
                        _vm.data.currency &&
                        _vm.data.currency.split("::-")[1].trim()
                    ) +
                      " " +
                      _vm._s(item.total)
                  ),
                ]),
              ])
            }),
            0
          ),
        ]),
        _c("div", { staticClass: "tm_bill_list" }, [
          _c("div", { staticClass: "tm_bill_list_in" }, [
            _c("div", { staticClass: "tm_bill_title" }, [_vm._v("Sub-Total:")]),
            _c("div", { staticClass: "tm_bill_value" }, [
              _vm._v(
                _vm._s(
                  _vm.data &&
                    _vm.data.currency &&
                    _vm.data.currency.split("::-")[1].trim()
                ) +
                  " " +
                  _vm._s(_vm.data && _vm.data.totalamount) +
                  " "
              ),
            ]),
          ]),
          _c("div", { staticClass: "tm_bill_list_in" }, [
            _c("div", { staticClass: "tm_bill_title" }, [_vm._v("CGST:")]),
            _c("div", { staticClass: "tm_bill_value" }, [
              _vm._v(
                " " +
                  _vm._s(_vm.data && _vm.data.cgst) +
                  "% Â  " +
                  _vm._s(
                    _vm.data &&
                      _vm.data.currency &&
                      _vm.data.currency.split("::-")[1].trim()
                  ) +
                  " " +
                  _vm._s(_vm.data && _vm.data.taxableAmount / 2) +
                  " "
              ),
            ]),
          ]),
          _c("div", { staticClass: "tm_bill_list_in" }, [
            _c("div", { staticClass: "tm_bill_title" }, [_vm._v("SGST:")]),
            _c("div", { staticClass: "tm_bill_value" }, [
              _vm._v(
                " " +
                  _vm._s(_vm.data && _vm.data.sgst) +
                  "% Â  " +
                  _vm._s(
                    _vm.data &&
                      _vm.data.currency &&
                      _vm.data.currency.split("::-")[1].trim()
                  ) +
                  " " +
                  _vm._s(_vm.data && _vm.data.taxableAmount / 2) +
                  " "
              ),
            ]),
          ]),
          _c("div", { staticClass: "tm_invoice_seperator" }),
          _c("div", { staticClass: "tm_bill_list_in" }, [
            _c("div", { staticClass: "tm_bill_title" }, [
              _vm._v("Mode: " + _vm._s(_vm.data && _vm.data.payment_method)),
            ]),
            _c("div", { staticClass: "tm_bill_value" }, [
              _vm._v(
                "Total: " +
                  _vm._s(
                    _vm.data &&
                      _vm.data.currency &&
                      _vm.data.currency.split("::-")[1].trim()
                  ) +
                  " " +
                  _vm._s(
                    _vm.data &&
                      Number(_vm.data.totalamount) +
                        Number(_vm.data.taxableAmount)
                  ) +
                  " "
              ),
            ]),
          ]),
        ]),
        _c(
          "div",
          {
            class: [
              "tm_pos_sample_text",
              { "crambled-black": _vm.crambledFlag },
            ],
          },
          [
            _vm._v(" **SAVE PAPER SAVE NATURE !! "),
            _c("br"),
            _vm._v(" Time: " + _vm._s(_vm.data && _vm.data.time) + " "),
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
    return _c("div", { staticClass: "tm_pos_invoice_heading" }, [
      _c("span", [_vm._v("Receipt")]),
    ])
  },
  function () {
    var _vm = this
    var _h = _vm.$createElement
    var _c = _vm._self._c || _h
    return _c("thead", [
      _c("tr", [
        _c("th", [_vm._v("Item")]),
        _c("th", [_vm._v("Price")]),
        _c("th", [_vm._v("Qty")]),
        _c("th", [_vm._v("Total")]),
      ]),
    ])
  },
]
render._withStripped = true



