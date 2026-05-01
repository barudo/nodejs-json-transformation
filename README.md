# API developer nodejs json transformation

## Project Description

Develop a nodejs function that takes two parameters: one is a configuration file for `node-json-transform`, the second is a Woocommerce order json.

The function will apply the transformation to the original json and return the new json.

Attached is the Woocommerce json and the expected output.

Deliverables expected is the configuration text for the transformation and the function to apply it.

## Acceptance Criteria

- critical - Delivers a Node.js function that uses the `node-json-transform` library to process data.
- critical - Matches the exact structure of the provided `orders_output` JSON file.
- critical - Flattens the nested `meta_data` values into single fields like `delivery_instructions` and `shipping_date`.
- critical - Moves `pa_color` and `size` from the product list directly into the line item objects.
- critical - Provides the configuration object used for the transformation as a separate file or text block.
- optional - Includes a test script to verify the function using the sample data.

## Solution

- `transformOrder.js` exports the Node.js function:

```js
transformOrder(config, woocommerceOrder)
```

- `transformConfig.js` exports the `node-json-transform` configuration object.
- `input/woocommerce_order.json` contains the valid sample WooCommerce order used by the test.
- `output/orders_output.json` contains the expected transformed output used by the test.
- `test.js` verifies the transformation against the files in `input/` and `output/`.

## Usage

```js
const transformOrder = require("./transformOrder");
const transformConfig = require("./transformConfig");

const transformedOrder = transformOrder(transformConfig, woocommerceOrder);
```

## Test

Install dependencies and run the sample verification:

```sh
npm install
npm test
```

Note: `attachments/woocomerce_original` is not valid JSON as provided because the `fee_lines` object and array are missing closing tokens before `coupon_lines`. The original attachment is retained unchanged. The runnable sample input is kept separately in `input/woocommerce_order.json` with that JSON syntax issue corrected.
