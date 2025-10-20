# Invoice Component

A dynamic, reusable invoice component for the shooting range management system.

## Features

- **Fully Dynamic**: All content is configurable through props
- **Responsive Design**: Works on desktop and mobile devices
- **Dark Mode Support**: Automatically adapts to dark/light themes
- **Print Ready**: Optimized for printing
- **TypeScript Support**: Full type definitions included
- **Customizable Actions**: Download and print functionality
- **Currency Formatting**: Automatic currency formatting
- **Date Formatting**: Automatic date formatting

## Usage

### Basic Usage

```vue
<template>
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
</template>

<script setup>
import Invoice from "@/components/ui/Invoice.vue";

const invoiceData = {
  invoiceNumber: "INV-2024-001",
  invoiceDate: new Date("2024-01-15"),
  dueDate: new Date("2024-02-15"),
  company: {
    name: "Your Company",
    address: {
      street: "123 Business St",
      city: "Business City",
      state: "BC",
      postalCode: "12345",
      country: "Country",
    },
    contact: {
      email: "contact@company.com",
      phone: "+1 (555) 123-4567",
    },
  },
  customer: {
    name: "Customer Name",
    address: {
      street: "123 Customer St",
      city: "Customer City",
      state: "CC",
      postalCode: "54321",
      country: "Country",
    },
  },
  items: [
    {
      name: "Service Name",
      description: "Service description",
      quantity: 1,
      rate: 100.0,
      amount: 100.0,
    },
  ],
  tax: 8.5,
  amountPaid: 0,
  thankYouMessage: "Thank you for your business!",
  currency: "USD",
};

const handleDownload = () => {
  // Implement PDF download logic
};

const handlePrint = () => {
  window.print();
};
</script>
```

### Using the Invoice Generator Utility

```javascript
import {
  generateReservationInvoice,
  getSampleReservationData,
  getSampleCustomerData,
  getDefaultCompanyData,
} from "@/utils/invoiceGenerator.js";

// Generate invoice from reservation data
const reservation = getSampleReservationData();
const customer = getSampleCustomerData();
const company = getDefaultCompanyData();

const invoiceData = generateReservationInvoice(reservation, customer, company);
```

## Props

| Prop              | Type        | Required | Default         | Description           |
| ----------------- | ----------- | -------- | --------------- | --------------------- |
| `invoiceNumber`   | String      | Yes      | -               | Unique invoice number |
| `invoiceDate`     | String/Date | Yes      | -               | Invoice date          |
| `dueDate`         | String/Date | Yes      | -               | Payment due date      |
| `company`         | Object      | Yes      | -               | Company information   |
| `customer`        | Object      | Yes      | -               | Customer information  |
| `items`           | Array       | Yes      | -               | Invoice line items    |
| `tax`             | Number      | No       | 0               | Tax amount            |
| `amountPaid`      | Number      | No       | 0               | Amount already paid   |
| `thankYouMessage` | String      | No       | Default message | Thank you message     |
| `showActions`     | Boolean     | No       | true            | Show action buttons   |
| `onDownload`      | Function    | No       | null            | Download handler      |
| `onPrint`         | Function    | No       | null            | Print handler         |
| `currency`        | String      | No       | 'USD'           | Currency code         |

## Data Structures

### Company Object

```typescript
interface Company {
  name: string;
  address: Address;
  contact: Contact;
}
```

### Customer Object

```typescript
interface Customer {
  name: string;
  address: Address;
}
```

### Address Object

```typescript
interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}
```

### Contact Object

```typescript
interface Contact {
  email: string;
  phone: string;
}
```

### Invoice Item Object

```typescript
interface InvoiceItem {
  name: string;
  description?: string;
  quantity: number;
  rate: number;
  amount?: number; // Optional, calculated if not provided
}
```

## Styling

The component uses Tailwind CSS classes and supports dark mode through the `dark:` prefix. The design is fully responsive and will adapt to different screen sizes.

## Testing

Visit `/invoice-test` in your application to see the component in action with sample data and interactive controls.

## Customization

### Custom Styling

You can customize the appearance by modifying the Tailwind classes in the component template.

### Custom Actions

Implement your own download and print handlers:

```javascript
const handleDownload = async () => {
  // Generate PDF using a library like jsPDF or Puppeteer
  const pdf = await generatePDF(invoiceData);
  pdf.save(`invoice-${invoiceData.invoiceNumber}.pdf`);
};

const handlePrint = () => {
  // Custom print logic
  window.print();
};
```

### Currency Formatting

The component automatically formats currency based on the `currency` prop using `Intl.NumberFormat`.

## Examples

See the following files for complete examples:

- `src/components/examples/InvoiceExample.vue` - Basic usage example
- `src/pages/InvoiceTest.vue` - Interactive test page
- `src/utils/invoiceGenerator.js` - Utility functions for generating invoice data

