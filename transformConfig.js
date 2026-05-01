const { transform } = require("node-json-transform");

function findMetaValue(metaData, key) {
  if (!Array.isArray(metaData)) {
    return undefined;
  }

  const found = metaData.find((item) => item && item.key === key);
  return found ? found.value : undefined;
}

const lineItemConfig = {
  item: {
    id: "id",
    name: "name",
    product_id: "product_id",
    variation_id: "variation_id",
    quantity: "quantity",
    tax_class: "tax_class",
    subtotal: "subtotal",
    subtotal_tax: "subtotal_tax",
    total: "total",
    total_tax: "total_tax",
    taxes: "taxes",
    meta_data: "meta_data",
    pa_color: "meta_data",
    size: "meta_data",
    sku: "sku",
    price: "price"
  },
  operate: [
    {
      on: "pa_color",
      run: (metaData) => findMetaValue(metaData, "pa_color")
    },
    {
      on: "size",
      run: (metaData) => findMetaValue(metaData, "size")
    }
  ],
  each: (lineItem) => {
    const hasProductAttributes = lineItem.pa_color !== undefined || lineItem.size !== undefined;

    if (lineItem.pa_color === undefined) {
      delete lineItem.pa_color;
    }

    if (lineItem.size === undefined) {
      delete lineItem.size;
    }

    if (hasProductAttributes) {
      delete lineItem.meta_data;
    }

    return lineItem;
  }
};

const orderTransformConfig = {
  item: {
    id: "id",
    parent_id: "parent_id",
    number: "number",
    order_key: "order_key",
    created_via: "created_via",
    version: "version",
    status: "status",
    currency: "currency",
    date_created: "date_created",
    date_created_gmt: "date_created_gmt",
    date_modified: "date_modified",
    date_modified_gmt: "date_modified_gmt",
    discount_total: "discount_total",
    discount_tax: "discount_tax",
    shipping_total: "shipping_total",
    shipping_tax: "shipping_tax",
    cart_tax: "cart_tax",
    total: "total",
    total_tax: "total_tax",
    prices_include_tax: "prices_include_tax",
    billing: "billing",
    shipping: "shipping",
    delivery_instructions: "fee_lines",
    shipping_date: "meta_data",
    line_items: "line_items",
    tax_lines: "tax_lines",
    shipping_lines: "shipping_lines",
    coupon_lines: "coupon_lines",
    refunds: "refunds",
    _links: "_links"
  },
  operate: [
    {
      on: "delivery_instructions",
      run: (feeLines) => {
        if (!Array.isArray(feeLines)) {
          return undefined;
        }

        const instructionFee = feeLines.find((feeLine) => feeLine && Array.isArray(feeLine.meta_data));
        return instructionFee
          ? findMetaValue(instructionFee.meta_data, "_wc_checkout_add_on_value")
          : undefined;
      }
    },
    {
      on: "shipping_date",
      run: (metaData) => findMetaValue(metaData, "_shipping_date")
    },
    {
      on: "line_items",
      run: (lineItems) => transform(Array.isArray(lineItems) ? lineItems : [], lineItemConfig)
    }
  ],
  each: (order) => {
    if (order.delivery_instructions === undefined) {
      delete order.delivery_instructions;
    }

    if (order.shipping_date === undefined) {
      delete order.shipping_date;
    }

    return order;
  }
};

module.exports = orderTransformConfig;
