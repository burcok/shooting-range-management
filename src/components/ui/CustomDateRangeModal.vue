<template>
  <Modal
    :is-open="isOpen"
    title="Özel Tarih Aralığı Seçin"
    :show-footer="true"
    @close="closeModal"
    @confirm="confirmSelection"
  >
    <div class="space-y-6">
      <!-- Instructions -->
      <div class="text-sm text-gray-600">
        Analiz etmek istediğiniz tarih aralığını seçin. Her günün altında o
        günkü gelir bilgisi görüntülenecektir.
      </div>

      <!-- Date Range Selection -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Start Date -->
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Başlangıç Tarihi
            </label>
            <DatePicker
              v-model="startDate"
              placeholder="Başlangıç tarihi seçin"
              :revenue-data="revenueData"
              position="left"
              class="w-full"
            />
          </div>

          <!-- Start Date Preview -->
          <div v-if="startDate" class="p-4 bg-gray-50 rounded-lg">
            <h4 class="text-sm font-medium text-gray-700 mb-2">
              Seçilen Başlangıç Tarihi
            </h4>
            <div class="text-lg font-semibold text-gray-900">
              {{ formatDate(startDate) }}
            </div>
            <div class="text-sm text-gray-600">
              {{ getDayName(startDate) }}
            </div>
          </div>
        </div>

        <!-- End Date -->
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Bitiş Tarihi
            </label>
            <DatePicker
              v-model="endDate"
              placeholder="Bitiş tarihi seçin"
              :revenue-data="revenueData"
              position="right"
              class="w-full"
            />
          </div>

          <!-- End Date Preview -->
          <div v-if="endDate" class="p-4 bg-gray-50 rounded-lg">
            <h4 class="text-sm font-medium text-gray-700 mb-2">
              Seçilen Bitiş Tarihi
            </h4>
            <div class="text-lg font-semibold text-gray-900">
              {{ formatDate(endDate) }}
            </div>
            <div class="text-sm text-gray-600">
              {{ getDayName(endDate) }}
            </div>
          </div>
        </div>
      </div>

      <!-- Date Range Summary -->
      <div
        v-if="startDate && endDate"
        class="p-4 bg-cyan-50 rounded-lg border border-cyan-200"
      >
        <h4 class="text-sm font-medium text-cyan-800 mb-2">
          Seçilen Tarih Aralığı
        </h4>
        <div class="text-lg font-semibold text-cyan-900">
          {{ formatDate(startDate) }} - {{ formatDate(endDate) }}
        </div>
        <div class="text-sm text-cyan-700">
          {{ getDateRangeInfo() }}
        </div>
      </div>

      <!-- Validation Messages -->
      <div
        v-if="validationMessage"
        class="p-3 bg-red-50 border border-red-200 rounded-md"
      >
        <div class="flex">
          <svg
            class="h-5 w-5 text-red-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"
            ></path>
          </svg>
          <div class="ml-3">
            <p class="text-sm text-red-800">{{ validationMessage }}</p>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import Modal from "./Modal.vue";
import DatePicker from "./DatePicker.vue";

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
  initialStartDate: {
    type: [Date, String, null],
    default: null,
  },
  initialEndDate: {
    type: [Date, String, null],
    default: null,
  },
  revenueData: {
    type: Object,
    default: () => ({}),
  },
});

const emit = defineEmits(["close", "confirm"]);

const startDate = ref(null);
const endDate = ref(null);
const validationMessage = ref("");

// Initialize dates when modal opens
watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) {
      startDate.value = props.initialStartDate
        ? new Date(props.initialStartDate)
        : null;
      endDate.value = props.initialEndDate
        ? new Date(props.initialEndDate)
        : null;
      validationMessage.value = "";
    }
  }
);

const formatDate = (date) => {
  if (!date) return "";
  const d = new Date(date);
  return `${d.getDate().toString().padStart(2, "0")}.${(d.getMonth() + 1).toString().padStart(2, "0")}.${d.getFullYear()}`;
};

const getDayName = (date) => {
  if (!date) return "";
  const d = new Date(date);
  const dayNames = [
    "Pazar",
    "Pazartesi",
    "Salı",
    "Çarşamba",
    "Perşembe",
    "Cuma",
    "Cumartesi",
  ];
  return dayNames[d.getDay()];
};

const getDateRangeInfo = () => {
  if (!startDate.value || !endDate.value) return "";

  const start = new Date(startDate.value);
  const end = new Date(endDate.value);
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

  return `${diffDays} günlük veri`;
};

const validateDates = () => {
  if (!startDate.value || !endDate.value) {
    validationMessage.value =
      "Lütfen hem başlangıç hem de bitiş tarihini seçin.";
    return false;
  }

  const start = new Date(startDate.value);
  const end = new Date(endDate.value);

  if (start > end) {
    validationMessage.value = "Başlangıç tarihi bitiş tarihinden sonra olamaz.";
    return false;
  }

  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays > 365) {
    validationMessage.value = "Maksimum 365 günlük bir aralık seçebilirsiniz.";
    return false;
  }

  if (diffDays < 1) {
    validationMessage.value = "En az 1 günlük bir aralık seçmelisiniz.";
    return false;
  }

  validationMessage.value = "";
  return true;
};

const closeModal = () => {
  emit("close");
};

const confirmSelection = () => {
  if (validateDates()) {
    emit("confirm", {
      startDate: startDate.value,
      endDate: endDate.value,
    });
    closeModal();
  }
};

// Clear validation message when dates change
watch([startDate, endDate], () => {
  if (validationMessage.value) {
    validationMessage.value = "";
  }
});
</script>
