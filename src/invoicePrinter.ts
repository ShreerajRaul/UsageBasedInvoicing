import { Invoice } from "./invoiceCalculator";

export function printInvoice(invoice: Invoice) {
  console.log(`Invoice for Customer: ${invoice.customerId}`);
  console.log("-----------------------------");
  console.log(
    `API Calls: ${invoice.apiCalls} calls -> $${invoice.apiCost.toFixed(2)}`
  );
  console.log(
    `Storage: ${invoice.storage} GB -> $${invoice.storageCost.toFixed(2)}`
  );
  console.log(
    `Compute Time: ${invoice.compute} minutes -> $${invoice.computeCost.toFixed(
      2
    )}`
  );
  console.log("-----------------------------");
  console.log(`Total Due: $${invoice.total.toFixed(2)}`);
  console.log("");
}
