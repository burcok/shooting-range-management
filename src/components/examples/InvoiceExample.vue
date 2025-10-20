<template>
  <div>
    <Invoice
      :invoice-number="invoiceData.invoiceNumber"
      :invoice-date="invoiceData.invoiceDate"
      :due-date="invoiceData.dueDate"
      :company="invoiceData.company"
      :customer="invoiceData.customer"
      :items="invoiceData.items"
      :tax="invoiceData.tax"
      :amount-paid="invoiceData.amountPaid"
      :thank-you-message="invoiceData.thankYouMessage"
      :currency="invoiceData.currency"
      :show-actions="true"
      :on-download="handleDownload"
      :on-print="handlePrint"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import Invoice from "../ui/Invoice.vue";

// Sample invoice data
const invoiceData = ref({
  invoiceNumber: "INV-2024-001",
  invoiceDate: new Date("2024-01-15"),
  dueDate: new Date("2024-02-15"),
  company: {
    name: "Shooting Range Pro",
    address: {
      street: "123 Range Road",
      city: "Sports City",
      state: "SC",
      postalCode: "12345",
      country: "United States",
    },
    contact: {
      email: "billing@shootingrangepro.com",
      phone: "+1 (555) 123-4567",
    },
  },
  customer: {
    name: "John Smith",
    address: {
      street: "456 Customer Lane",
      city: "Customer City",
      state: "CC",
      postalCode: "54321",
      country: "United States",
    },
  },
  items: [
    {
      name: "Range Time - 1 Hour",
      description: "Indoor shooting range access",
      quantity: 2,
      rate: 25.0,
      amount: 50.0,
    },
    {
      name: "Equipment Rental",
      description: "Safety gear and targets",
      quantity: 1,
      rate: 15.0,
      amount: 15.0,
    },
    {
      name: "Ammunition Package",
      description: "9mm rounds - 50 count",
      quantity: 3,
      rate: 20.0,
      amount: 60.0,
    },
  ],
  tax: 12.5,
  amountPaid: 0,
  thankYouMessage:
    "Thank you for choosing Shooting Range Pro! If you have any questions about this invoice, please contact us.",
  currency: "USD",
});

// Action handlers
const handleDownload = () => {
  console.log("Downloading invoice PDF...");
  // Implement PDF download logic here
  alert("PDF download functionality would be implemented here");
};

const handlePrint = () => {
  console.log("Printing invoice...");
  window.print();
};
</script>
