const { transform } = require("node-json-transform");

function transformOrder(config, woocommerceOrder) {
  if (!config || typeof config !== "object") {
    throw new TypeError("A node-json-transform configuration object is required.");
  }

  if (!woocommerceOrder || typeof woocommerceOrder !== "object" || Array.isArray(woocommerceOrder)) {
    throw new TypeError("A WooCommerce order object is required.");
  }

  return transform(woocommerceOrder, config);
}

module.exports = transformOrder;
