# ZEITLOS | Timeless Elegance. Modern Luxury.

ZEITLOS is a German-inspired premium full-stack luxury fashion e-commerce platform. Built with a minimal dark aesthetic accented by rich metallic gold cues, it offers an exclusive catalog navigation, persistent shopping bag structures, wishlists, order placement histories, and administrative controls.

---

## Tech Stack Overview

### Frontend
- **Framework**: React.js with Vite builder
- **Styling**: Tailwind CSS & Vanilla styling cues
- **Routing**: React Router DOM (v6 layout-outlet routes)
- **State Management**: React Context API (Auth, Cart, Wishlist)
- **API Client**: Axios (configured with token interceptor)
- **Animations**: Framer Motion transitions
- **Notifications**: React Toastify alerts

### Backend
- **Framework**: Node.js & Express.js server
- **Database**: PostgreSQL hosted via Supabase
- **ORM Integration**: Prisma ORM Client
- **Security & Session**: JWT & bcrypt cryptography

---

## Folder Architecture

```
zeitlos/
├── zeitlos-backend/
│   ├── config/             # Database connection setup
│   ├── controllers/        # Business logic controllers
│   ├── middleware/         # Auth verification and global errors
│   ├── prisma/             # schema.prisma definitions
│   ├── routes/             # Route mapping routes
│   ├── app.js              # Express app configs
│   └── server.js           # Server startup script
│
└── zeitlos-frontend/
    ├── src/
    │   ├── assets/         # Static visual cues
    │   ├── components/     # UI units (Navbar, ProductCard, etc.)
    │   ├── context/        # Auth, Cart, and Wishlist contexts
    │   ├── hooks/          # useAuth, useCart, useWishlist hooks
    │   ├── layouts/        # Root layouts
    │   ├── pages/          # Full pages (Home, Products, Admin, etc.)
    │   ├── routes/         # Routing configs
    │   ├── services/       # Service layers (Axios clients)
    │   ├── utils/          # formatters.js
    │   ├── App.jsx         # App routes wrap
    │   └── main.jsx        # App mounting
    ├── tailwind.config.js  # Styling setups
    └── vite.config.js      # Reverse-proxy settings
```

---

## Setup & Startup Instructions

### 1. Database Provisioning
The PostgreSQL database has already been successfully synced and schema migrated using Prisma.
To push schema changes in the future, navigate to `zeitlos-backend/` and execute:
```bash
npx prisma db push
```

### 2. Launching the Backend Server
1. Navigate to the backend directory:
   ```bash
   cd zeitlos-backend
   ```
2. Make sure `.env` variables match the connection string.
3. Boot the development server:
   ```bash
   npm run dev
   ```
   The backend server runs on `http://localhost:5000`.

### 3. Launching the Frontend Client
1. Navigate to the frontend directory:
   ```bash
   cd zeitlos-frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Boot the Vite development environment:
   ```bash
   npm run dev
   ```
   The frontend runs on `http://localhost:3000` (automatically proxies requests targeting `/api` to port `5000`).

---

## API Endpoints List

### Authentication & Profiles (`/api/auth`)
- `POST /register` - Register a new account (instantiates empty cart/wishlist)
- `POST /login` - Log in a user (returns token)
- `GET /profile` - Retrieve current user profile details
- `PUT /profile` - Update details (name, email, password hashes)

### Catalog & Categories (`/api/products` & `/api/categories`)
- `GET /products` - List products matching queries (filter, sort, search)
- `GET /products/slug/:slug` - Retrieve single product information
- `POST /products` - Register a new product (Admin)
- `PUT /products/:id` - Edit a product (Admin)
- `DELETE /products/:id` - Delete a product (Admin)
- `GET /categories` - List categories
- `POST /categories` - Create a new category (Admin)
- `DELETE /categories/:id` - Delete category (Admin)

### Cart Operations (`/api/cart`)
- `GET /` - Retrieve user's shopping bag
- `POST /` - Add items/increase quantities
- `PUT /:itemId` - Adjust quantities directly
- `DELETE /:itemId` - Remove line item
- `DELETE /` - Flush/clear the bag

### Wishlists (`/api/wishlist`)
- `GET /` - List items in user wishlist
- `POST /toggle` - Toggle (add/remove) item from wishlist

### Order Transactions (`/api/orders`)
- `POST /` - Place a new order (depletes stock, clears cart)
- `GET /my-orders` - List customer's own order log
- `GET /:id` - Get order by ID (customer/admin only)
- `GET /` - List all orders (Admin)
- `PUT /:id/status` - Change order shipping or payment status (Admin)

### Reviews (`/api/reviews`)
- `POST /` - Post review for a product (verified buyers only)
- `GET /product/:productId` - List reviews for a product
