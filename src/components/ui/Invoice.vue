<template>
  <!-- Invoice -->
  <div class="max-w-340 px-4 sm:px-6 lg:px-8 mx-auto my-4 sm:my-10">
    <div class="sm:w-11/12 lg:w-3/4 mx-auto">
      <!-- Card -->
      <div
        class="flex flex-col p-4 sm:p-10 bg-white shadow-md rounded-xl dark:bg-neutral-800"
      >
        <!-- Grid -->
        <div class="flex justify-between">
          <div>
            <svg
              class="size-10"
              width="26"
              height="26"
              viewBox="0 0 26 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 26V13C1 6.37258 6.37258 1 13 1C19.6274 1 25 6.37258 25 13C25 19.6274 19.6274 25 13 25H12"
                class="stroke-blue-600 dark:stroke-white"
                stroke="currentColor"
                stroke-width="2"
              />
              <path
                d="M5 26V13.16C5 8.65336 8.58172 5 13 5C17.4183 5 21 8.65336 21 13.16C21 17.6666 17.4183 21.32 13 21.32H12"
                class="stroke-blue-600 dark:stroke-white"
                stroke="currentColor"
                stroke-width="2"
              />
              <circle
                cx="13"
                cy="13.0214"
                r="5"
                fill="currentColor"
                class="fill-blue-600 dark:fill-white"
              />
            </svg>

            <h1
              class="mt-2 text-lg md:text-xl font-semibold text-blue-600 dark:text-white"
            >
              {{ company.name }}
            </h1>
          </div>
          <!-- Col -->

          <div class="text-end">
            <h2
              class="text-2xl md:text-3xl font-semibold text-gray-800 dark:text-neutral-200"
            >
              Invoice #
            </h2>
            <span class="mt-1 block text-gray-500 dark:text-neutral-500">{{
              invoiceNumber
            }}</span>

            <address
              class="mt-4 not-italic text-gray-800 dark:text-neutral-200"
            >
              {{ company.address.street }}<br />
              {{ company.address.city }}<br />
              {{ company.address.postalCode }}, {{ company.address.country
              }}<br />
              {{ company.address.state }}<br />
            </address>
          </div>
          <!-- Col -->
        </div>
        <!-- End Grid -->

        <!-- Grid -->
        <div class="mt-8 grid sm:grid-cols-2 gap-3">
          <div>
            <h3
              class="text-lg font-semibold text-gray-800 dark:text-neutral-200"
            >
              Bill to:
            </h3>
            <h3
              class="text-lg font-semibold text-gray-800 dark:text-neutral-200"
            >
              {{ customer.name }}
            </h3>
            <address
              class="mt-2 not-italic text-gray-500 dark:text-neutral-500"
            >
              {{ customer.address.street }},<br />
              {{ customer.address.city }}, {{ customer.address.state }}
              {{ customer.address.postalCode }},<br />
              {{ customer.address.country }}<br />
            </address>
          </div>
          <!-- Col -->

          <div class="sm:text-end space-y-2">
            <!-- Grid -->
            <div class="grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-2">
              <dl class="grid sm:grid-cols-5 gap-x-3">
                <dt
                  class="col-span-3 font-semibold text-gray-800 dark:text-neutral-200"
                >
                  Invoice date:
                </dt>
                <dd class="col-span-2 text-gray-500 dark:text-neutral-500">
                  {{ formatDate(invoiceDate) }}
                </dd>
              </dl>
              <dl class="grid sm:grid-cols-5 gap-x-3">
                <dt
                  class="col-span-3 font-semibold text-gray-800 dark:text-neutral-200"
                >
                  Due date:
                </dt>
                <dd class="col-span-2 text-gray-500 dark:text-neutral-500">
                  {{ formatDate(dueDate) }}
                </dd>
              </dl>
            </div>
            <!-- End Grid -->
          </div>
          <!-- Col -->
        </div>
        <!-- End Grid -->

        <!-- Table -->
        <div class="mt-6">
          <div
            class="border border-gray-200 p-4 rounded-lg space-y-4 dark:border-neutral-700"
          >
            <div class="hidden sm:grid sm:grid-cols-5">
              <div
                class="sm:col-span-2 text-xs font-medium text-gray-500 uppercase dark:text-neutral-500"
              >
                Item
              </div>
              <div
                class="text-start text-xs font-medium text-gray-500 uppercase dark:text-neutral-500"
              >
                Qty
              </div>
              <div
                class="text-start text-xs font-medium text-gray-500 uppercase dark:text-neutral-500"
              >
                Rate
              </div>
              <div
                class="text-end text-xs font-medium text-gray-500 uppercase dark:text-neutral-500"
              >
                Amount
              </div>
            </div>

            <div
              class="hidden sm:block border-b border-gray-200 dark:border-neutral-700"
            ></div>

            <div
              v-for="(item, index) in items"
              :key="index"
              class="grid grid-cols-3 sm:grid-cols-5 gap-2"
            >
              <div class="col-span-full sm:col-span-2">
                <h5
                  class="sm:hidden text-xs font-medium text-gray-500 uppercase dark:text-neutral-500"
                >
                  Item
                </h5>
                <p class="font-medium text-gray-800 dark:text-neutral-200">
                  {{ item.name }}
                </p>
                <p
                  v-if="item.description"
                  class="text-sm text-gray-500 dark:text-neutral-500"
                >
                  {{ item.description }}
                </p>
              </div>
              <div>
                <h5
                  class="sm:hidden text-xs font-medium text-gray-500 uppercase dark:text-neutral-500"
                >
                  Qty
                </h5>
                <p class="text-gray-800 dark:text-neutral-200">
                  {{ item.quantity }}
                </p>
              </div>
              <div>
                <h5
                  class="sm:hidden text-xs font-medium text-gray-500 uppercase dark:text-neutral-500"
                >
                  Rate
                </h5>
                <p class="text-gray-800 dark:text-neutral-200">
                  {{ formatCurrency(item.rate) }}
                </p>
              </div>
              <div>
                <h5
                  class="sm:hidden text-xs font-medium text-gray-500 uppercase dark:text-neutral-500"
                >
                  Amount
                </h5>
                <p class="sm:text-end text-gray-800 dark:text-neutral-200">
                  {{ formatCurrency(item.amount) }}
                </p>
              </div>
            </div>

            <div
              v-if="items.length > 0"
              class="sm:hidden border-b border-gray-200 dark:border-neutral-700"
            ></div>
          </div>
        </div>
        <!-- End Table -->

        <!-- Flex -->
        <div class="mt-8 flex sm:justify-end">
          <div class="w-full max-w-2xl sm:text-end space-y-2">
            <!-- Grid -->
            <div class="grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-2">
              <dl class="grid sm:grid-cols-5 gap-x-3">
                <dt
                  class="col-span-3 font-semibold text-gray-800 dark:text-neutral-200"
                >
                  Subtotal:
                </dt>
                <dd class="col-span-2 text-gray-500 dark:text-neutral-500">
                  {{ formatCurrency(subtotal) }}
                </dd>
              </dl>

              <dl v-if="tax > 0" class="grid sm:grid-cols-5 gap-x-3">
                <dt
                  class="col-span-3 font-semibold text-gray-800 dark:text-neutral-200"
                >
                  Tax:
                </dt>
                <dd class="col-span-2 text-gray-500 dark:text-neutral-500">
                  {{ formatCurrency(tax) }}
                </dd>
              </dl>

              <dl class="grid sm:grid-cols-5 gap-x-3">
                <dt
                  class="col-span-3 font-semibold text-gray-800 dark:text-neutral-200"
                >
                  Total:
                </dt>
                <dd class="col-span-2 text-gray-500 dark:text-neutral-500">
                  {{ formatCurrency(total) }}
                </dd>
              </dl>

              <dl v-if="amountPaid > 0" class="grid sm:grid-cols-5 gap-x-3">
                <dt
                  class="col-span-3 font-semibold text-gray-800 dark:text-neutral-200"
                >
                  Amount paid:
                </dt>
                <dd class="col-span-2 text-gray-500 dark:text-neutral-500">
                  {{ formatCurrency(amountPaid) }}
                </dd>
              </dl>

              <dl
                v-if="dueBalance !== total"
                class="grid sm:grid-cols-5 gap-x-3"
              >
                <dt
                  class="col-span-3 font-semibold text-gray-800 dark:text-neutral-200"
                >
                  Due balance:
                </dt>
                <dd class="col-span-2 text-gray-500 dark:text-neutral-500">
                  {{ formatCurrency(dueBalance) }}
                </dd>
              </dl>
            </div>
            <!-- End Grid -->
          </div>
        </div>
        <!-- End Flex -->

        <div class="mt-8 sm:mt-12">
          <h4 class="text-lg font-semibold text-gray-800 dark:text-neutral-200">
            Thank you!
          </h4>
          <p class="text-gray-500 dark:text-neutral-500">
            {{ thankYouMessage }}
          </p>
          <div class="mt-2">
            <p
              class="block text-sm font-medium text-gray-800 dark:text-neutral-200"
            >
              {{ company.contact.email }}
            </p>
            <p
              class="block text-sm font-medium text-gray-800 dark:text-neutral-200"
            >
              {{ company.contact.phone }}
            </p>
          </div>
        </div>

        <p class="mt-5 text-sm text-gray-500 dark:text-neutral-500">
          © {{ currentYear }} {{ company.name }}.
        </p>
      </div>
      <!-- End Card -->

      <!-- Buttons -->
      <div v-if="showActions" class="mt-6 flex justify-end gap-x-3">
        <button
          v-if="onDownload"
          @click="onDownload"
          class="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-2xs hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-gray-50 dark:bg-transparent dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800"
        >
          <svg
            class="shrink-0 size-4"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" x2="12" y1="15" y2="3" />
          </svg>
          Invoice PDF
        </button>
        <button
          v-if="onPrint"
          @click="onPrint"
          class="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-hidden focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
        >
          <svg
            class="shrink-0 size-4"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="6 9 6 2 18 2 18 9" />
            <path
              d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"
            />
            <rect width="12" height="8" x="6" y="14" />
          </svg>
          Print
        </button>
      </div>
      <!-- End Buttons -->
    </div>
  </div>
  <!-- End Invoice -->
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  // Invoice basic info
  invoiceNumber: {
    type: String,
    required: true,
  },
  invoiceDate: {
    type: [String, Date],
    required: true,
  },
  dueDate: {
    type: [String, Date],
    required: true,
  },

  // Company info
  company: {
    type: Object,
    required: true,
    default: () => ({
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
    }),
  },

  // Customer info
  customer: {
    type: Object,
    required: true,
    default: () => ({
      name: "Customer Name",
      address: {
        street: "123 Customer St",
        city: "Customer City",
        state: "CC",
        postalCode: "54321",
        country: "Country",
      },
    }),
  },

  // Invoice items
  items: {
    type: Array,
    required: true,
    default: () => [],
  },

  // Tax and totals
  tax: {
    type: Number,
    default: 0,
  },
  amountPaid: {
    type: Number,
    default: 0,
  },

  // Messages
  thankYouMessage: {
    type: String,
    default:
      "If you have any questions concerning this invoice, use the following contact information:",
  },

  // Actions
  showActions: {
    type: Boolean,
    default: true,
  },
  onDownload: {
    type: Function,
    default: null,
  },
  onPrint: {
    type: Function,
    default: null,
  },

  // Currency
  currency: {
    type: String,
    default: "USD",
  },
});

// Computed properties
const subtotal = computed(() => {
  return props.items.reduce(
    (sum, item) => sum + (item.amount || item.quantity * item.rate),
    0
  );
});

const total = computed(() => {
  return subtotal.value + props.tax;
});

const dueBalance = computed(() => {
  return total.value - props.amountPaid;
});

const currentYear = computed(() => {
  return new Date().getFullYear();
});

// Methods
const formatDate = (date) => {
  if (!date) return "";
  const d = new Date(date);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
};

const formatCurrency = (amount) => {
  if (typeof amount !== "number") return "$0.00";

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: props.currency,
  });

  return formatter.format(amount);
};

// Default print function
const defaultPrint = () => {
  window.print();
};

// Set default print function if none provided
if (props.onPrint === null) {
  props.onPrint = defaultPrint;
}
</script>
