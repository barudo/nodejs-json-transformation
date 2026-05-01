const assert = require("assert/strict");
const fs = require("fs");
const path = require("path");

const transformOrder = require("./transformOrder");
const transformConfig = require("./transformConfig");

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

const originalOrder = readJson(path.join(__dirname, "input", "woocommerce_order.json"));
const expectedOrder = readJson(path.join(__dirname, "output", "orders_output.json"));
const transformedOrder = transformOrder(transformConfig, originalOrder);

assert.deepEqual(transformedOrder, expectedOrder);

console.log("Transformation output matches output/orders_output.json.");
