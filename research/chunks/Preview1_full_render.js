__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c("div", { staticClass: "newbody" }, [
    _c(
      "div",
      {
        ref: "posBill",
        class: [
          "restaurant-bill-background",
          { "restaurant-bill-crumpled-bg": _vm.crambledFlag },
        ],
      },
      [
        _c("div", { staticClass: "col-lg-12 topLogo" }, [
          _vm.data.logo_url
            ? _c("img", {
                staticClass: "logo",
                attrs: { src: _vm.data.logo_url, alt: "logo" },
              })
            : _vm._e(),
        ]),
        _c("p", { staticClass: "top" }, [_vm._v("WELCOME!!!")]),
        _vm.data && _vm.data.cinSelected !== "1"
          ? _c("p", { staticClass: "top", staticStyle: { margin: "4px" } }, [
              _vm.data && _vm.data.cinSelected === "2"
                ? _c("span", [
                    _vm._v(" GST No " + _vm._s(_vm.data && _vm.data.cin) + " "),
                  ])
                : _vm._e(),
            ])
          : _vm._e(),
        _c(
          "p",
          {
            staticClass: "top",
            staticStyle: { "font-size": "12px!important" },
          },
          [_vm._v(" " + _vm._s(_vm.data && _vm.data.rest_name))]
        ),
        _c("p", {
          staticClass: "top",
          domProps: {
            innerHTML: _vm._s(
              _vm.multilineHtml(_vm.data && _vm.data.rest_address)
            ),
          },
        }),
        _c("p", { staticClass: "top" }, [_vm._v("Original Receipt")]),
        _c("div", { staticClass: "table-element" }, [
          _c("p", { staticStyle: { margin: "4px" } }, [
            _vm._v("Date: " + _vm._s(_vm.getFormattedDate)),
          ]),
          _c("p", { staticStyle: { margin: "4px" } }, [
            _vm._v(" Time: " + _vm._s(_vm.data && _vm.data.time)),
          ]),
        ]),
        _c("div", { staticClass: "table-element" }, [
          _c("p", { staticStyle: { margin: "4px" } }, [
            _vm._v(_vm._s(_vm.data && _vm.data.customer_name)),
          ]),
        ]),
        _c("div", { staticClass: "table-element" }, [
          _c("p", { staticStyle: { margin: "4px" } }, [
            _vm._v("Table: #" + _vm._s(_vm.data && _vm.data.table_no)),
          ]),
        ]),
        _c("div", { staticClass: "table1" }, [
          _c("div", { staticClass: "table-element" }, [
            _c("p", { staticStyle: { margin: "4px" } }, [
              _vm._v("Receipt No.: " + _vm._s(_vm.data && _vm.data.invoice_id)),
            ]),
          ]),
        ]),
        _c("table", [
          _vm._m(0),
          _c(
            "tbody",
            _vm._l(_vm.data.items, function (item, index) {
              return _c("tr", { key: index }, [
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
                _c("td", { staticClass: "text-left" }, [
                  _vm._v(
                    _vm._s(
                      _vm.data &&
                        _vm.data.currency &&
                        _vm.data.currency.split("::-")[1].trim()
                    ) +
                      " " +
                      _vm._s(item.total) +
                      " "
                  ),
                ]),
              ])
            }),
            0
          ),
        ]),
        _c("div", { staticClass: "table-element" }, [
          _c(
            "p",
            { staticStyle: { "margin-left": "auto", "margin-top": "20px" } },
            [
              _vm._v(
                "Sub Total: " +
                  _vm._s(
                    _vm.data &&
                      _vm.data.currency &&
                      _vm.data.currency.split("::-")[1].trim()
                  ) +
                  " " +
                  _vm._s(_vm.data && _vm.data.totalamount)
              ),
            ]
          ),
        ]),
        _c("div", { staticClass: "table-element" }, [
          _c("p", { staticStyle: { "margin-left": "auto" } }, [
            _vm._v(
              "CGST: " +
                _vm._s(_vm.data && _vm.data.cgst) +
                "% Â  " +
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
        _c("div", { staticClass: "table-element" }, [
          _c("p", { staticStyle: { "margin-left": "auto" } }, [
            _vm._v(
              "SGST: " +
                _vm._s(_vm.data && _vm.data.sgst) +
                "% Â  " +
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
        _c("div", { staticClass: "table-element" }, [
          _c("p", { staticStyle: { "margin-left": "auto" } }, [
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
                )
            ),
          ]),
        ]),
        _c("div", { staticClass: "table-element" }, [
          _c("p", { staticStyle: { margin: "4px" } }, [
            _vm._v("MODE: " + _vm._s(_vm.data && _vm.data.payment_method)),
          ]),
        ]),
        _vm._m(1),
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
        _c("th", [_vm._v("Description")]),
        _c("th", [_vm._v("Qty")]),
        _c("th", [_vm._v("Price")]),
        _c("th", [_vm._v("Subtotal")]),
      ]),
    ])
  },
  function () {
    var _vm = this
    var _h = _vm.$createElement
    var _c = _vm._self._c || _h
    return _c("p", { staticClass: "bottom text-uppercase" }, [
      _vm._v("SAVE PAPER SAVE NATURE !! "),
      _c("br"),
      _vm._v("Thank you for a delicious meal."),
    ])
  },
]
render._withStripped = true



