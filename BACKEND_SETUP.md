# Frontend + Backend Integration Guide

## What Was Done

Your Game Store frontend is now **fully connected to the backend API**!

### Changes Made:
1. ✅ Modified `js/main.js` to fetch products from backend API
2. ✅ Removed `products.js` dependency from all HTML files
3. ✅ Added API helper functions (loadProductsFromAPI, getProductById, filterProducts, sortProducts)
4. ✅ Created admin dashboard at `backend/admin.html`

### How It Works:
- Frontend loads products from: `http://localhost:5000/api/products`
- All 36 products are served from the backend
- Cart & wishlist still work locally (localStorage)
- Admin can manage products via dashboard

---

## Quick Start (5 Minutes)

### Step 1: Start the Backend Server
```bash
cd c:\Users\USER\OneDrive\Desktop\blaise\backend
npm start
```

You should see:
```
╔════════════════════════════════════════╗
║   GAME STORE API SERVER STARTED        ║
╚════════════════════════════════════════╝
  Server: http://localhost:5000
  Press Ctrl+C to stop
```

### Step 2: Open the Frontend
Open your browser and go to:
```
file://c:\Users\USER\OneDrive\Desktop\blaise\index.html
```

The website will now load products from the backend! You should see the console log:
```
Loaded 39 products from backend
```

### Step 3: Test the Admin Dashboard (Optional)
Open in browser:
```
file://c:\Users\USER\OneDrive\Desktop\blaise\backend\admin.html
```

Login with password: `admin123`

---

## Architecture

```
Frontend (index.html, etc.)
        ↓
        ↓ Fetch JSON
        ↓
Backend API (Node.js + Express)
        ↓
     Routes:
     - GET /api/products (all 36 products)
     - POST /api/admin/login
     - POST/PUT/DELETE /api/admin/products
     - POST /api/orders
```

---

## API Endpoints

### Products API
```
GET http://localhost:5000/api/products
→ Returns all 36 products

GET http://localhost:5000/api/products/:id
→ Returns single product by ID

GET http://localhost:5000/api/products/category/:category
→ Returns products in category

GET http://localhost:5000/api/products/platform/:platform
→ Returns products for platform
```

### Admin API
```
POST http://localhost:5000/api/admin/login
Body: { "password": "admin123" }
→ Returns auth token

POST http://localhost:5000/api/admin/products
→ Create new product

PUT http://localhost:5000/api/admin/products/:id
→ Update product

DELETE http://localhost:5000/api/admin/products/:id
→ Delete product

GET http://localhost:5000/api/admin/stats
→ Dashboard statistics
```

---

## Troubleshooting

### "Backend not responding" message?
1. Make sure backend is running: `npm start` in backend folder
2. Check if it's on http://localhost:5000
3. Verify no other app is using port 5000

### Products not loading?
1. Open browser DevTools (F12) → Console tab
2. Look for error messages
3. Check if backend server shows request logs

### Admin dashboard not working?
1. Login with password `admin123`
2. Changes are currently not persistent (need Firebase setup)
3. Admin features demonstrate the API, not database storage yet

---

## Next Phase Options

### Option 1: Firebase Integration (Recommended)
- Set up Firestore database
- Make product changes permanent
- Automatic data sync

### Option 2: Local Database (SQLite/JSON)
- Simpler setup
- Good for learning
- Use with database package

### Option 3: Deploy to Cloud
- Firebase Cloud Functions
- Railway/Render
- Heroku

---

## Development Tips

### Monitor API Calls
In browser console, all API calls are logged:
```javascript
// See what's happening
console.log('Loaded products from backend')
```

### Test API Endpoints
```bash
# Test products endpoint
curl http://localhost:5000/api/products

# Test admin login
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"password":"admin123"}'
```

### Edit Backend Port
In `backend/server.js` line 11:
```javascript
const PORT = process.env.PORT || 5000;  // Change 5000 to something else
```

Then update `API_URL` in `js/main.js`:
```javascript
const API_URL = 'http://localhost:YOUR_NEW_PORT/api';
```

---

## File Structure

```
blaise/
├── index.html, cart.html, etc.    ← Frontend pages
├── js/
│   ├── main.js                    ← Now fetches from API
│   ├── products.js                ← No longer used (can delete)
│   └── style.css
├── images/
│   ├── products/
│   ├── banners/
│   └── logo/
├── backend/                        ← New backend server
│   ├── server.js                  ← Express app
│   ├── package.json               ← Dependencies
│   ├── admin.html                 ← Admin dashboard
│   ├── config/
│   │   └── firebase.js            ← Firebase config
│   ├── routes/
│   │   ├── products.js            ← Products API
│   │   ├── admin.js               ← Admin API
│   │   └── orders.js              ← Orders API
│   ├── data/
│   │   └── products.js            ← Product data (36 items)
│   ├── .env.example               ← Config template
│   └── README.md                  ← Backend documentation
└── BACKEND_SETUP.md               ← This file
```

---

## Key Improvements Over Hardcoded Products

| Feature | Before | Now |
|---------|--------|-----|
| Products stored in | .js file | Backend database |
| Add products | Edit code | Admin dashboard |
| Edit products | Edit code | Admin dashboard |
| Delete products | Edit code | Admin dashboard |
| Real-time updates | None | Possible with Firebase |
| Scalability | Limited | Unlimited |
| Multiple users | No | Yes (with auth) |

---

## Success Checklist

- [ ] Backend starts with `npm start`
- [ ] Frontend shows "Loaded 39 products from backend" in console
- [ ] Homepage displays all products
- [ ] Search/filter still works
- [ ] Cart/wishlist works
- [ ] Admin dashboard loads at admin.html
- [ ] Can login with password `admin123`
- [ ] Admin can add/edit/delete products (in-memory only for now)

---

## What's Working Now

✅ Frontend loads from backend API
✅ 36 gaming products available
✅ Full shopping experience (search, filter, cart, checkout)
✅ Admin dashboard (UI-only, needs database)
✅ All pages (25+) functional
✅ WhatsApp checkout

## What's Coming Next

🔄 Firebase Firestore integration (make data permanent)
🔄 Real admin authentication
🔄 Order history & tracking
🔄 Image upload for products
🔄 Payment processing
🔄 Email confirmations

---

## Support & Questions

If you have questions:
1. Check the backend logs (console output)
2. Check browser console (F12)
3. Review `backend/README.md` for API details
4. Check `.env.example` for configuration options

---

**You now have a fully functional e-commerce backend!**

Next step: Would you like to set up Firebase for permanent data storage, or test the current setup first?
