# Game Store Backend API

Node.js + Express backend for the Game Store e-commerce website.

## Project Structure

```
backend/
├── server.js              # Main Express server
├── package.json           # Dependencies
├── .env.example           # Environment variables template
├── config/
│   └── firebase.js        # Firebase Admin SDK configuration
├── routes/
│   ├── products.js        # GET products endpoints
│   ├── admin.js           # Admin product management endpoints
│   └── orders.js          # Order creation and management endpoints
├── data/
│   └── products.js        # Product database (36 products)
└── README.md              # This file
```

## Installation & Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` and add your Firebase credentials and admin password.

### 3. Download Firebase Service Account Key

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Project Settings (gear icon)
4. Click "Service Accounts" tab
5. Click "Generate New Private Key"
6. Save the JSON file and name it `serviceAccountKey.json`
7. Place it in the `backend/config/` folder

## API Endpoints

### Products API (`/api/products`)

- **GET /api/products** - Get all products
- **GET /api/products/:id** - Get product by ID
- **GET /api/products/category/:category** - Get products by category
- **GET /api/products/platform/:platform** - Get products by platform

### Admin API (`/api/admin`)

- **POST /api/admin/login** - Admin login (requires password)
  ```json
  { "password": "your-admin-password" }
  ```

- **POST /api/admin/products** - Create new product
  ```json
  {
    "id": "unique-id",
    "name": "Product Name",
    "platform": "PlayStation",
    "category": "Games",
    "price": 59.99,
    "image": "filename.jpg"
  }
  ```

- **PUT /api/admin/products/:id** - Update product
- **DELETE /api/admin/products/:id** - Delete product
- **GET /api/admin/stats** - Get dashboard stats

### Orders API (`/api/orders`)

- **POST /api/orders** - Create new order
  ```json
  {
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "items": [...],
    "total": 199.99,
    "paymentMethod": "credit-card",
    "shippingAddress": "..."
  }
  ```

- **GET /api/orders** - Get all orders
- **GET /api/orders/:orderId** - Get order details
- **PUT /api/orders/:orderId/status** - Update order status
- **GET /api/orders/stats/summary** - Get order statistics

## Running the Server

### Development Mode

```bash
npm run dev
```

The server will start on `http://localhost:5000`

You'll see:
```
╔════════════════════════════════════════╗
║   GAME STORE API SERVER STARTED        ║
╚════════════════════════════════════════╝

  Server: http://localhost:5000
  Press Ctrl+C to stop
```

### Test the Server

Visit `http://localhost:5000/` in your browser to see available endpoints.

Health check: `http://localhost:5000/health`

## Database

Currently, products are loaded from `/backend/data/products.js` (36 gaming products).

**Next Phase:** Migrate to Firebase Firestore for persistent storage and real-time updates.

## Admin Authentication

Default admin password: `admin123` (change in `.env` file)

Steps to manage products:
1. POST to `/api/admin/login` with password
2. Use returned token for subsequent requests
3. POST/PUT/DELETE to `/api/admin/products` endpoints

## Firebase Integration

Currently configured but not fully implemented. When enabled:
- Products will be stored in Firestore
- Admin authentication via Firebase Auth
- Order storage in Firestore
- Real-time inventory tracking
- File upload for product images

## Connecting Frontend to Backend

Update frontend API calls to point to backend:

```javascript
// Before: Using local data
const products = require('./products.js');

// After: Calling backend API
fetch('http://localhost:5000/api/products')
  .then(res => res.json())
  .then(data => console.log(data.data));
```

## Deployment

### Firebase Cloud Functions (Recommended)

```bash
firebase deploy --only functions
```

### Traditional Hosting (Heroku, Railway, Render)

```bash
npm start
```

## Troubleshooting

### "Cannot find module 'firebase-admin'"
```bash
npm install firebase-admin
```

### "Port 5000 already in use"
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### "CORS error from frontend"
Make sure `FRONTEND_URL` in `.env` matches your frontend origin.

## Next Steps

1. Set up Firebase credentials (serviceAccountKey.json)
2. Migrate products to Firestore
3. Set up real authentication
4. Implement image upload
5. Connect frontend to backend API
6. Set up payment processing
7. Deploy to production

## Support

For issues or questions, check the error logs in the console.

---

**Note:** This is a beginner-friendly backend. As you grow, consider adding:
- Input validation (joi, express-validator)
- Database migrations
- API documentation (Swagger)
- Unit & integration tests
- Better error handling
- Rate limiting
- Security headers
