"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const invoiceCalculator_1 = require("../src/invoiceCalculator");
describe("InvoiceCalculator", () => {
    it("should correctly calculate invoice for API calls under 10,000", () => {
        const entry = {
            CustomerId: "CUST001",
            API_Calls: 5000,
            Storage_GB: 20,
            Compute_Minutes: 100,
        };
        const invoice = (0, invoiceCalculator_1.calculateInvoice)(entry);
        expect(invoice.apiCost).toBe(50);
        expect(invoice.storageCost).toBe(5);
        expect(invoice.computeCost).toBe(5);
        expect(invoice.total).toBe(60);
    });
    it("should correctly calculate invoice for API calls above 10,000", () => {
        const entry = {
            CustomerId: "CUST002",
            API_Calls: 12000,
            Storage_GB: 40,
            Compute_Minutes: 200,
        };
        const invoice = (0, invoiceCalculator_1.calculateInvoice)(entry);
        expect(invoice.apiCost).toBe(10000 * 0.01 + 2000 * 0.008);
        expect(invoice.storageCost).toBe(10);
        expect(invoice.computeCost).toBe(10);
        expect(invoice.total).toBe(136);
    });
});
