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
      _c("div", { staticClass: "col-lg-12 topLogo" }, [
        _vm.data.logo_url
          ? _c("img", {
              staticClass: "logo",
              attrs: { src: _vm.data.logo_url, alt: "logo" },
            })
          : _vm._e(),
      ]),
      _vm.data && _vm.data.cinSelected !== "1"
        ? _c("p", { staticClass: "top", staticStyle: { margin: "4px" } }, [
            _vm.data && _vm.data.cinSelected === "2"
              ? _c("span", [
                  _vm._v(" GST No " + _vm._s(_vm.data && _vm.data.cin) + " "),
                ])
              : _vm._e(),
          ])
        : _vm._e(),
      _c("h2", { staticClass: "business-name" }, [
        _vm._v(_vm._s(_vm.data && _vm.data.rest_name) + " "),
      ]),
      _c("p", {
        staticClass: "address",
        domProps: {
          innerHTML: _vm._s(
            _vm.multilineHtml(_vm.data && _vm.data.rest_address)
          ),
        },
      }),
      _c("div", { staticClass: "divider" }),
      _c(
        "div",
        { staticClass: "items" },
        [
          _vm._m(0),
          _vm._l(_vm.data.items, function (item, index) {
            return _c("div", { key: index, staticClass: "item" }, [
              _c("span", {
                staticStyle: { flex: "2" },
                domProps: {
                  innerHTML: _vm._s(_vm.multilineHtml(item.description)),
                },
              }),
              _c(
                "span",
                { staticStyle: { flex: "1", "text-align": "center" } },
                [_vm._v(_vm._s(item.quantity))]
              ),
              _c(
                "span",
                { staticStyle: { flex: "1", "text-align": "right" } },
                [
                  _vm._v(
                    _vm._s(
                      _vm.data &&
                        _vm.data.currency &&
                        _vm.data.currency.split("::-")[1].trim()
                    ) +
                      " " +
                      _vm._s(item.item_price)
                  ),
                ]
              ),
              _c(
                "span",
                { staticStyle: { flex: "1", "text-align": "right" } },
                [
                  _vm._v(
                    _vm._s(
                      _vm.data &&
                        _vm.data.currency &&
                        _vm.data.currency.split("::-")[1].trim()
                    ) +
                      " " +
                      _vm._s(item.total)
                  ),
                ]
              ),
            ])
          }),
        ],
        2
      ),
      _c("div", { staticClass: "summary" }, [
        _c("div", { staticClass: "item" }, [
          _c("span", [_vm._v("Sub Total")]),
          _c("span", [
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
        _c("div", { staticClass: "taxitem" }, [
          _c("p", { staticStyle: { "margin-bottom": "0px !important" } }, [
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
          _c("p", [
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
      ]),
      _c("div", { staticClass: "divider" }),
      _c("div", { staticClass: "total-section" }, [
        _c("strong", [_vm._v("TOTAL")]),
        _c("strong", [
          _vm._v(
            _vm._s(
              _vm.data &&
                _vm.data.currency &&
                _vm.data.currency.split("::-")[1].trim()
            ) +
              " " +
              _vm._s(
                _vm.data &&
                  Number(_vm.data.totalamount) + Number(_vm.data.taxableAmount)
              )
          ),
        ]),
      ]),
      _c("div", { staticClass: "divider" }),
      _c("p", { staticClass: "paid" }, [
        _vm._v("Paid By: "),
        _c("span", [_vm._v(_vm._s(_vm.data && _vm.data.payment_method))]),
      ]),
      _c("p", { staticClass: "meta" }, [
        _vm._v(
          " " +
            _vm._s(_vm.getFormattedDate) +
            " : " +
            _vm._s(_vm.data && _vm.data.time)
        ),
        _c("br"),
        _vm._v(" Receipt No: " + _vm._s(_vm.data && _vm.data.invoice_id)),
        _c("br"),
        _vm._v(" Table No: " + _vm._s(_vm.data && _vm.data.table_no)),
        _c("br"),
        _vm._v(
          " Customer : " + _vm._s(_vm.data && _vm.data.customer_name) + " "
        ),
      ]),
      _vm._m(1),
    ]
  )
}
var staticRenderFns = [
  function () {
    var _vm = this
    var _h = _vm.$createElement
    var _c = _vm._self._c || _h
    return _c("div", { staticClass: "item header" }, [
      _c("span", { staticStyle: { flex: "2" } }, [_vm._v("Item")]),
      _c("span", { staticStyle: { flex: "1", "text-align": "center" } }, [
        _vm._v("Qty"),
      ]),
      _c("span", { staticStyle: { flex: "1", "text-align": "right" } }, [
        _vm._v("Price"),
      ]),
      _c("span", { staticStyle: { flex: "1", "text-align": "right" } }, [
        _vm._v("Subtotal"),
      ]),
    ])
  },
  function () {
    var _vm = this
    var _h = _vm.$createElement
    var _c = _vm._self._c || _h
    return _c("p", { staticClass: "thankyou" }, [
      _vm._v("SAVE PAPER SAVE NATURE !! "),
      _c("br"),
      _vm._v(" Thank You For Supporting"),
      _c("br"),
      _vm._v("Local Business!"),
    ])
  },
]
render._withStripped = true



