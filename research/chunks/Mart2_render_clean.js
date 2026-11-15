var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c("div", { staticClass: "mb2-outer", style: _vm.layoutStyleRoot }, [
    _c(
      "section",
      {
        ref: "mb2Sheet",
        staticClass: "main-pd-wrapper",
        style: _vm.layoutStyleBill,
      },
      [
        _c("div", { staticClass: "brand" }, [
          _vm.data.logo_url
            ? _c("img", {
                staticClass: "signLogo",
                attrs: { src: _vm.data.logo_url, alt: "logo" },
              })
            : _vm._e(),
          _c(
            "p",
            {
              staticStyle: {
                "-webkit-print-color-adjust": "exact",
                "print-color-adjust": "exact",
                "font-weight": "bold",
                color: "#000",
                "margin-top": "15px",
                "font-size": "18px",
              },
            },
            [_vm._v(" " + _vm._s(_vm.data && _vm.data.mart_name) + " ")]
          ),
          _c("p", { staticStyle: { margin: "15px auto" } }, [
            _c("span", {
              domProps: {
                innerHTML: _vm._s(
                  _vm.multilineHtml(_vm.data && _vm.data.mart_address)
                ),
              },
            }),
          ]),
          _vm.data && _vm.data.cinSelected !== "1"
            ? _c("p", [
                _c("b", [_vm._v("GSTIN:")]),
                _vm._v(" " + _vm._s(_vm.data && _vm.data.cin) + " "),
              ])
            : _vm._e(),
          _c("p", [
            _c("b", [_vm._v("FSSAI No.:")]),
            _vm._v(" " + _vm._s(_vm.data && _vm.data.fssai_no) + " "),
          ]),
          _c("hr", {
            staticStyle: {
              "-webkit-print-color-adjust": "exact",
              "print-color-adjust": "exact",
              border: "1px dashed rgb(131, 131, 131)",
              margin: "25px auto",
            },
          }),
        ]),
        _c(
          "table",
          { staticStyle: { width: "100%", "table-layout": "fixed" } },
          [
            _vm._m(0),
            _c(
              "tbody",
              _vm._l(_vm.data.items, function (item, index) {
                return _c("tr", { key: index, staticClass: "invoice-items" }, [
                  _c("td", [_vm._v(_vm._s(index))]),
                  _c("td", {
                    domProps: {
                      innerHTML: _vm._s(_vm.multilineHtml(item.description)),
                    },
                  }),
                  _c("td", [_vm._v(_vm._s(item.quantity))]),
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
                  _c("td", { staticStyle: { "text-align": "right" } }, [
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
          ]
        ),
        _c(
          "table",
          {
            staticStyle: {
              width: "100%",
              "-webkit-print-color-adjust": "exact",
              "print-color-adjust": "exact",
              background: "#fcbd024f",
              "border-radius": "4px",
            },
          },
          [
            _c("thead", [
              _c("tr", [
                _c("th", [_vm._v("Sub Total")]),
                _c("th", [_vm._v(" ")]),
                _c("th", [_vm._v(" ")]),
                _c("th", [_vm._v(" ")]),
                _c("th", { staticStyle: { "text-align": "right" } }, [
                  _vm._v(
                    _vm._s(
                      _vm.data &&
                        _vm.data.currency &&
                        _vm.data.currency.split("::-")[1].trim()
                    ) +
                      " " +
                      _vm._s(_vm.data && _vm.data.totalamount)
                  ),
                ]),
              ]),
            ]),
          ]
        ),
        _c(
          "table",
          {
            staticStyle: {
              width: "100%",
              "margin-top": "15px",
              border: "1px dashed #00cd00",
              "border-radius": "3px",
            },
          },
          [
            _c("thead", [
              _c("tr", [
                _c("td", [
                  _vm._v(
                    "Total Saving In " +
                      _vm._s(
                        _vm.data &&
                          _vm.data.currency &&
                          _vm.data.currency.split("::-")[1].trim()
                      ) +
                      ":"
                  ),
                ]),
                _c("td", { staticStyle: { "text-align": "right" } }, [
                  _vm._v(
                    _vm._s(
                      _vm.data &&
                        _vm.data.currency &&
                        _vm.data.currency.split("::-")[1].trim()
                    ) +
                      " " +
                      _vm._s(_vm.data && _vm.data.taxableAmount)
                  ),
                ]),
              ]),
              _c("tr", [
                _c("td", [_vm._v("Total Saving In %:")]),
                _c("td", { staticStyle: { "text-align": "right" } }, [
                  _vm._v(
                    _vm._s(_vm.data && Number(_vm.data.sgst * 2).toFixed(2)) +
                      "%"
                  ),
                ]),
              ]),
            ]),
          ]
        ),
        _c(
          "table",
          {
            staticStyle: {
              width: "100%",
              "-webkit-print-color-adjust": "exact",
              "print-color-adjust": "exact",
              background: "#fcbd024f",
              "border-radius": "4px",
            },
          },
          [
            _c("thead", [
              _c("tr", [
                _c("th", [_vm._v("Total")]),
                _c("th", [_vm._v(" ")]),
                _c("th", [_vm._v(" ")]),
                _c("th", [_vm._v(" ")]),
                _c("th", { staticStyle: { "text-align": "right" } }, [
                  _vm._v(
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
                      )
                  ),
                ]),
              ]),
            ]),
          ]
        ),
        _c(
          "div",
          {
            staticStyle: {
              "-webkit-print-color-adjust": "exact",
              "print-color-adjust": "exact",
              "text-align": "center",
              margin: "auto",
              "line-height": "1.5",
              "font-size": "14px",
              color: "#4a4a4a",
            },
          },
          [
            _vm._v(
              " Payment Method: " + _vm._s(_vm.data && _vm.data.payment_method)
            ),
            _c("br"),
            _vm._v(
              " Transaction ID: " + _vm._s(_vm.data && _vm.data.trans_id) + " "
            ),
            _c("br"),
            _vm._v(
              "Customer Name: " +
                _vm._s(_vm.data && _vm.data.customer_name) +
                " "
            ),
            _c("br"),
            _vm._v(" Thank You ! Please visit again "),
          ]
        ),
      ]
    ),
  ])
}
var staticRenderFns = [
  function () {
    var _vm = this
    var _h = _vm.$createElement
    var _c = _vm._self._c || _h
    return _c("thead", [
      _c("tr", [
        _c("th", { staticStyle: { width: "50px", "padding-left": "0" } }, [
          _vm._v("Sn."),
        ]),
        _c("th", { staticStyle: { width: "180px" } }, [_vm._v("Item Name")]),
        _c("th", [_vm._v("Qty")]),
        _c("th", { staticStyle: { width: "80px" } }, [_vm._v("Net Amount")]),
        _c(
          "th",
          { staticStyle: { "text-align": "right", "padding-right": "0" } },
          [_vm._v("Total")]
        ),
      ]),
    ])
  },
]
render._withStripped = true



