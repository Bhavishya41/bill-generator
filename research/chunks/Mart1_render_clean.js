var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "div",
    { staticClass: "wrapper mart-bill-p1", style: _vm.layoutStyleRoot },
    [
      _c(
        "div",
        {
          ref: "martBillSheet",
          staticClass: "bill",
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
          ]),
          _c("div", { staticClass: "brand" }, [
            _vm._v(" " + _vm._s(_vm.data && _vm.data.mart_name) + " "),
          ]),
          _c("div", { staticClass: "address" }, [
            _c("span", {
              domProps: {
                innerHTML: _vm._s(
                  _vm.multilineHtml(_vm.data && _vm.data.mart_address)
                ),
              },
            }),
            _vm._v(" "),
            _c("br"),
            _vm._v(" Phone No: " + _vm._s(_vm.data && _vm.data.phone_no) + " "),
          ]),
          _vm.data && _vm.data.cinSelected !== "1"
            ? _c("div", { staticClass: "shop-details" }, [
                _vm._v(" GST No.: " + _vm._s(_vm.data && _vm.data.cin) + " "),
              ])
            : _vm._e(),
          _c("div", { staticClass: "shop-details" }, [
            _vm._v(
              " FSSAI No.: " + _vm._s(_vm.data && _vm.data.fssai_no) + " "
            ),
          ]),
          _c("div", [_vm._v("RETAIL INVOICE")]),
          _c("div", { staticClass: "bill-details" }, [
            _c("div", { staticClass: "flex justify-between" }, [
              _c("div", [
                _vm._v("BILL NO: " + _vm._s(_vm.data && _vm.data.invoice_id)),
              ]),
            ]),
            _c("div", { staticClass: "flex justify-between" }, [
              _c("div", [_vm._v("BILL DATE: " + _vm._s(_vm.getFormattedDate))]),
              _c("div", [_vm._v("TIME: " + _vm._s(_vm.data && _vm.data.time))]),
            ]),
          ]),
          _c(
            "table",
            { staticClass: "table" },
            [
              _vm._m(0),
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
              _c("tr", { staticClass: "total" }, [
                _c("td"),
                _c("td", [_vm._v("Total")]),
                _c("td"),
                _c("td", [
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
              _c("tr", [
                _c("td"),
                _c("td", [_vm._v("CGST")]),
                _c("td", [_vm._v(_vm._s(_vm.data && _vm.data.cgst) + "%")]),
                _c("td", [
                  _vm._v(
                    _vm._s(
                      _vm.data &&
                        _vm.data.currency &&
                        _vm.data.currency.split("::-")[1].trim()
                    ) +
                      " " +
                      _vm._s(_vm.data && _vm.data.taxableAmount / 2)
                  ),
                ]),
              ]),
              _c("tr", [
                _c("td"),
                _c("td", [_vm._v("SGST")]),
                _c("td", [_vm._v(_vm._s(_vm.data && _vm.data.sgst) + "%")]),
                _c("td", [
                  _vm._v(
                    _vm._s(
                      _vm.data &&
                        _vm.data.currency &&
                        _vm.data.currency.split("::-")[1].trim()
                    ) +
                      " " +
                      _vm._s(_vm.data && _vm.data.taxableAmount / 2)
                  ),
                ]),
              ]),
              _c("tr", { staticClass: "net-amount" }, [
                _c("td"),
                _c("td", [_vm._v("Net Amount")]),
                _c("td"),
                _c("td", [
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
            ],
            2
          ),
          _vm._v(
            " Payment Method: " + _vm._s(_vm.data && _vm.data.payment_method)
          ),
          _c("br"),
          _vm._v(
            " Transaction ID: " + _vm._s(_vm.data && _vm.data.trans_id) + " "
          ),
          _c("br"),
          _vm._v(
            "Customer Name: " + _vm._s(_vm.data && _vm.data.customer_name) + " "
          ),
          _c("br"),
          _vm._v(" Thank You ! Please visit again "),
        ]
      ),
    ]
  )
}
var staticRenderFns = [
  function () {
    var _vm = this
    var _h = _vm.$createElement
    var _c = _vm._self._c || _h
    return _c("tr", { staticClass: "header" }, [
      _c("th", [_vm._v(" Particulars ")]),
      _c("th", [_vm._v(" Rate ")]),
      _c("th", [_vm._v(" Qty ")]),
      _c("th", [_vm._v(" Amount ")]),
    ])
  },
]
render._withStripped = true



