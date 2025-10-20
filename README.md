# Shooting Range Management - Admin Panel

A Vue 3 admin panel for managing shooting range operations including reservations, stock management, customer tracking, and reporting.

## Features

- 🔐 **Authentication System** - Secure login with JWT tokens and refresh token support
- 📊 **Dashboard** - Overview of key metrics and recent activities
- 📅 **Reservation Management** - Track and manage shooting range bookings
- 📦 **Stock Management** - Monitor ammunition, weapons, and accessories inventory
- 👥 **Customer Management** - Customer profiles and booking history
- 📈 **Reports** - Detailed analytics and exportable reports

## Tech Stack

- **Frontend**: Vue 3 + Vite
- **Styling**: TailwindCSS + Flowbite + Preline UI
- **State Management**: Pinia
- **Routing**: Vue Router with authentication guards
- **HTTP Client**: Axios with interceptors
- **Development**: ESLint + Prettier

## Project Structure

```
src/
├── assets/           # Images and styles
├── components/       # Reusable UI components
│   ├── ui/          # Basic UI components
│   └── layout/      # Layout components
├── composables/     # Vue composables
├── layouts/         # Page layouts
├── pages/           # Route components
│   ├── auth/        # Authentication pages
│   ├── dashboard/   # Dashboard
│   ├── reservations/
│   ├── stock/
│   ├── customers/
│   └── reports/
├── router/          # Vue Router configuration
├── services/        # API services
├── store/           # Pinia stores
└── utils/           # Utility functions
```

## Getting Started

### Prerequisites

- Node.js (v20.19.0 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your API URL:
   ```
   VITE_API_URL=http://localhost:3000/api
   VITE_APP_NAME=PoligonAdmin
   ```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Demo Mode

The application includes a **demo mode** that allows you to test all features without a backend:

- **Login**: Use any email and password to log in
- **Demo Data**: Pre-populated with sample reservations, customers, and stock items
- **Full Functionality**: All UI components and navigation work as expected

To disable demo mode and connect to a real backend, set `DEMO_MODE = false` in `src/services/authService.js`.

### Build

Build for production:

```bash
npm run build
```

### Preview

Preview production build:

```bash
npm run preview
```

## API Integration

The application expects a backend API with the following endpoints:

### Authentication
- `POST /auth/login` - User login
- `GET /auth/me` - Get current user
- `POST /auth/logout` - User logout
- `POST /auth/refresh` - Refresh access token

### Reservations
- `GET /reservations` - List reservations
- `POST /reservations` - Create reservation
- `PUT /reservations/:id` - Update reservation
- `DELETE /reservations/:id` - Delete reservation

### Stock
- `GET /stock` - List stock items
- `POST /stock` - Add stock item
- `PUT /stock/:id` - Update stock item
- `DELETE /stock/:id` - Delete stock item

### Customers
- `GET /customers` - List customers
- `GET /customers/:id` - Get customer details

### Reports
- `GET /reports/daily` - Daily reports
- `GET /reports/export` - Export reports

## Authentication Flow

1. User enters credentials on login page
2. Frontend sends login request to backend
3. Backend returns JWT token and user data
4. Token is stored in localStorage and Pinia store
5. All subsequent requests include Bearer token
6. Route guards protect authenticated routes
7. Token refresh is handled automatically on 401 errors

## Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Contributing

1. Follow the existing code style
2. Use conventional commits
3. Add tests for new features
4. Update documentation as needed

## License

This project is licensed under the MIT License.
