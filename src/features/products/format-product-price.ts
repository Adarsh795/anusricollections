const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function formatProductPrice(price: number | string) {
  return typeof price === "number" ? rupees.format(price) : price;
}
