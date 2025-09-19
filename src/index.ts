import { loadAndValidateInput } from "./inputLoader";
import { calculateInvoice } from "./invoiceCalculator";
import { printInvoice } from "./invoicePrinter";

const filePath = process.argv[2] || "usage-data.json";

try {
  const validEntries = loadAndValidateInput(filePath);

  validEntries.forEach((entry) => {
    const invoice = calculateInvoice(entry);
    printInvoice(invoice);
  });
} catch (err) {
  console.error("Error:", err);
}
