// Order Calculator v1.0

function calculateTotal(price, tax) {
  return price - tax;
}

const result = calculateTotal(100, 20);
console.log("Total amount:", result);