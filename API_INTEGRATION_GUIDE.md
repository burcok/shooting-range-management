# 🔌 Vue 3 Admin Panel - API Integration Guide

## 🎯 **Overview**

This guide explains how to connect the Vue 3 admin panel to a real backend API by disabling demo mode and implementing actual data fetching.

## 🔧 **Step 1: Disable Demo Mode**

### Update Auth Service

In `src/services/authService.js`, change:

```javascript
// Change this:
const DEMO_MODE = true;

// To this:
const DEMO_MODE = false;
```

## 🌐 **Step 2: Backend API Requirements**

### Authentication Endpoints

#### POST /api/auth/login

**Request:**

```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "SUPER_ADMIN"
  }
}
```

#### GET /api/auth/me

**Headers:**

```
Authorization: Bearer <token>
```

**Response:**

```json
{
  "id": 1,
  "name": "Admin User",
  "email": "admin@example.com",
  "role": "SUPER_ADMIN"
}
```

#### POST /api/auth/logout

**Headers:**

```
Authorization: Bearer <token>
```

**Response:**

```json
{
  "message": "Logged out successfully"
}
```

#### POST /api/auth/refresh

**Headers:**

```
Authorization: Bearer <token>
```

**Response:**

```json
{
  "token": "new-refreshed-token"
}
```

## 📊 **Step 3: Data Endpoints**

### Reservations API

#### GET /api/reservations

**Query Parameters:**

- `date` - Filter by date
- `status` - Filter by status
- `page` - Page number
- `limit` - Items per page

**Response:**

```json
{
  "data": [
    {
      "id": 1,
      "customer": {
        "id": 1,
        "name": "Ahmet Yılmaz",
        "email": "ahmet@email.com"
      },
      "date": "2024-01-15",
      "time": "14:00",
      "status": "CONFIRMED",
      "shots": 50,
      "package": {
        "id": 1,
        "name": "Standard Package"
      }
    }
  ],
  "total": 25,
  "page": 1,
  "limit": 10
}
```

#### POST /api/reservations

**Request:**

```json
{
  "customerId": 1,
  "date": "2024-01-15",
  "time": "14:00",
  "packageId": 1,
  "shots": 50
}
```

### Stock API

#### GET /api/stock

**Response:**

```json
{
  "data": [
    {
      "id": 1,
      "name": "9mm Mermi",
      "type": "BULLET",
      "quantity": 1000,
      "minQuantity": 100,
      "price": 2.5,
      "sku": "BUL-9MM-001"
    }
  ]
}
```

#### POST /api/stock

**Request:**

```json
{
  "name": "9mm Mermi",
  "type": "BULLET",
  "quantity": 1000,
  "minQuantity": 100,
  "price": 2.5,
  "sku": "BUL-9MM-001"
}
```

### Customers API

#### GET /api/customers

**Response:**

```json
{
  "data": [
    {
      "id": 1,
      "name": "Ahmet Yılmaz",
      "email": "ahmet@email.com",
      "phone": "0555 123 4567",
      "totalReservations": 5,
      "lastReservation": "2024-01-10",
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ]
}
```

### Reports API

#### GET /api/reports/daily

**Query Parameters:**

- `date` - Specific date
- `from` - Start date
- `to` - End date

**Response:**

```json
{
  "date": "2024-01-15",
  "totalRevenue": 2000,
  "totalReservations": 8,
  "totalShots": 400,
  "averageCustomer": 2.5
}
```

## 🔄 **Step 4: Update Services**

### Create Reservation Service

`src/services/reservationService.js`:

```javascript
import api from "./api";

export const getReservations = (params = {}) => {
  return api.get("/reservations", { params });
};

export const createReservation = (data) => {
  return api.post("/reservations", data);
};

export const updateReservation = (id, data) => {
  return api.put(`/reservations/${id}`, data);
};

export const deleteReservation = (id) => {
  return api.delete(`/reservations/${id}`);
};
```

### Create Stock Service

`src/services/stockService.js`:

```javascript
import api from "./api";

export const getStock = () => {
  return api.get("/stock");
};

export const createStockItem = (data) => {
  return api.post("/stock", data);
};

export const updateStockItem = (id, data) => {
  return api.put(`/stock/${id}`, data);
};

export const deleteStockItem = (id) => {
  return api.delete(`/stock/${id}`);
};
```

### Create Customer Service

`src/services/customerService.js`:

```javascript
import api from "./api";

export const getCustomers = (params = {}) => {
  return api.get("/customers", { params });
};

export const getCustomer = (id) => {
  return api.get(`/customers/${id}`);
};

export const createCustomer = (data) => {
  return api.post("/customers", data);
};

export const updateCustomer = (id, data) => {
  return api.put(`/customers/${id}`, data);
};
```

### Create Report Service

`src/services/reportService.js`:

```javascript
import api from "./api";

export const getDailyReport = (date) => {
  return api.get("/reports/daily", { params: { date } });
};

export const getReport = (params) => {
  return api.get("/reports", { params });
};

export const exportReport = (params) => {
  return api.get("/reports/export", {
    params,
    responseType: "blob",
  });
};
```

## 📱 **Step 5: Update Components**

### Dashboard with Real Data

`src/pages/dashboard/Dashboard.vue`:

```vue
<script setup>
import { ref, onMounted } from "vue";
import { getDailyReport } from "../../services/reportService";

const stats = ref({
  totalReservations: 0,
  activeCustomers: 0,
  stockItems: 0,
  dailyRevenue: 0,
});

const loading = ref(true);

onMounted(async () => {
  try {
    const response = await getDailyReport(
      new Date().toISOString().split("T")[0]
    );
    stats.value = response.data;
  } catch (error) {
    console.error("Failed to load dashboard data:", error);
  } finally {
    loading.value = false;
  }
});
</script>
```

### Reservations with Real Data

`src/pages/reservations/Reservations.vue`:

```vue
<script setup>
import { ref, onMounted } from "vue";
import { getReservations } from "../../services/reservationService";

const reservations = ref([]);
const loading = ref(true);
const filters = ref({
  date: "",
  status: "",
});

const loadReservations = async () => {
  try {
    loading.value = true;
    const response = await getReservations(filters.value);
    reservations.value = response.data.data;
  } catch (error) {
    console.error("Failed to load reservations:", error);
  } finally {
    loading.value = false;
  }
};

onMounted(loadReservations);
</script>
```

## 🔒 **Step 6: Error Handling**

### Global Error Handler

`src/utils/errorHandler.js`:

```javascript
export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response;

    switch (status) {
      case 401:
        // Unauthorized - redirect to login
        window.location.href = "/login";
        break;
      case 403:
        // Forbidden
        return "Bu işlem için yetkiniz bulunmuyor";
      case 404:
        return "Kaynak bulunamadı";
      case 500:
        return "Sunucu hatası oluştu";
      default:
        return data?.message || "Bir hata oluştu";
    }
  } else if (error.request) {
    // Network error
    return "Bağlantı hatası. Lütfen internet bağlantınızı kontrol edin";
  } else {
    // Other error
    return error.message || "Bilinmeyen hata";
  }
};
```

## 🧪 **Step 7: Testing**

### API Testing Checklist

- [ ] Authentication endpoints work
- [ ] Data endpoints return correct format
- [ ] Error handling works properly
- [ ] Loading states display correctly
- [ ] Empty states show when no data
- [ ] Form submissions work
- [ ] File uploads function (if needed)

### Environment Testing

- [ ] Development environment
- [ ] Staging environment
- [ ] Production environment
- [ ] Different browsers
- [ ] Mobile devices

## 🚀 **Step 8: Deployment**

1. **Update Environment Variables**:

   ```env
   VITE_API_URL=https://your-api-domain.com/api
   ```

2. **Build and Deploy**:

   ```bash
   npm run build
   # Deploy dist/ folder to your hosting
   ```

3. **Verify Integration**:
   - Test login functionality
   - Check data loading
   - Verify error handling
   - Test all CRUD operations

---

**🎯 Your Vue 3 Admin Panel is now connected to a real backend!**
