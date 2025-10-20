<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <div class="container mx-auto py-8">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Invoice Component Test
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          This page demonstrates the dynamic invoice component with sample data.
        </p>
      </div>

      <!-- Sample Invoice -->
      <Invoice
        :invoice-number="sampleInvoice.invoiceNumber"
        :invoice-date="sampleInvoice.invoiceDate"
        :due-date="sampleInvoice.dueDate"
        :company="sampleInvoice.company"
        :customer="sampleInvoice.customer"
        :items="sampleInvoice.items"
        :tax="sampleInvoice.tax"
        :amount-paid="sampleInvoice.amountPaid"
        :thank-you-message="sampleInvoice.thankYouMessage"
        :currency="sampleInvoice.currency"
        :show-actions="true"
        :on-download="handleDownload"
        :on-print="handlePrint"
      />

      <!-- Controls Section -->
      <div class="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Test Controls
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-3">
              Generate New Invoice
            </h3>
            <button
              @click="generateNewInvoice"
              class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Generate Sample Invoice
            </button>
          </div>

          <div>
            <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-3">
              Invoice Actions
            </h3>
            <div class="space-x-2">
              <button
                @click="handleDownload"
                class="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                Test Download
              </button>
              <button
                @click="handlePrint"
                class="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors"
              >
                Test Print
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Usage Example -->
      <div class="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Usage Example
        </h2>
        <pre
          class="bg-gray-100 dark:bg-gray-700 p-4 rounded-md overflow-x-auto text-sm"
        ><code>&lt;Invoice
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
/&gt;</code></pre>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import Invoice from "../components/ui/Invoice.vue";
import {
  generateReservationInvoice,
  getSampleReservationData,
  getSampleCustomerData,
  getDefaultCompanyData,
} from "../utils/invoiceGenerator.js";

// Sample invoice data
const sampleInvoice = ref({
  invoiceNumber: "INV-2024-001",
  invoiceDate: new Date("2024-01-15"),
  dueDate: new Date("2024-02-15"),
  company: {
    name: "Elite Shooting Range",
    address: {
      street: "123 Range Boulevard",
      city: "Sports City",
      state: "SC",
      postalCode: "12345",
      country: "United States",
    },
    contact: {
      email: "billing@eliteshootingrange.com",
      phone: "+1 (555) 123-4567",
    },
  },
  customer: {
    name: "John Smith",
    address: {
      street: "456 Customer Street",
      city: "Customer City",
      state: "CC",
      postalCode: "54321",
      country: "United States",
    },
  },
  items: [
    {
      name: "Range Time - 2 Hours",
      description: "Indoor shooting range access",
      quantity: 2,
      rate: 25.0,
      amount: 50.0,
    },
    {
      name: "Safety Gear Package",
      description: "Ear protection, eye protection, and safety vest",
      quantity: 1,
      rate: 10.0,
      amount: 10.0,
    },
    {
      name: "Target Package",
      description: "Paper targets and mounting supplies",
      quantity: 1,
      rate: 5.0,
      amount: 5.0,
    },
    {
      name: "9mm Ammunition",
      description: "50 rounds",
      quantity: 1,
      rate: 20.0,
      amount: 20.0,
    },
    {
      name: "Basic Firearm Safety",
      description: "One-on-one safety instruction",
      quantity: 1,
      rate: 50.0,
      amount: 50.0,
    },
  ],
  tax: 10.8,
  amountPaid: 0,
  thankYouMessage:
    "Thank you for choosing Elite Shooting Range! We look forward to seeing you again.",
  currency: "USD",
});

// Generate a new sample invoice
const generateNewInvoice = () => {
  const reservation = getSampleReservationData();
  const customer = getSampleCustomerData();
  const company = getDefaultCompanyData();

  // Add some variation to the sample data
  const variations = [
    { name: "Jane Doe", city: "Metro City" },
    { name: "Mike Johnson", city: "Downtown" },
    { name: "Sarah Wilson", city: "Uptown" },
  ];

  const variation = variations[Math.floor(Math.random() * variations.length)];
  customer.firstName = variation.name.split(" ")[0];
  customer.lastName = variation.name.split(" ")[1];
  customer.address.city = variation.city;

  const newInvoice = generateReservationInvoice(reservation, customer, company);
  sampleInvoice.value = newInvoice;
};

// Action handlers
const handleDownload = () => {
  console.log("Downloading invoice PDF...");
  alert("PDF download functionality would be implemented here");
};

const handlePrint = () => {
  console.log("Printing invoice...");
  window.print();
};

// Initialize with sample data
onMounted(() => {
  generateNewInvoice();
});
</script>

