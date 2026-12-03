// Admin API Routes
// Product management: add, edit, delete products

const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const multer = require('multer');

// Configure multer for image uploads
const uploadsDir = path.join(__dirname, '../uploads/images');

// Create uploads directory if it doesn't exist
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'product-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Simple admin authentication (in production, use proper auth with Firebase)
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
let isAdminAuthenticated = false;

// Admin Login
router.post('/login', (req, res) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({
        success: false,
        error: 'Password required'
      });
    }

    if (password === ADMIN_PASSWORD) {
      isAdminAuthenticated = true;
      res.json({
        success: true,
        message: 'Admin login successful',
        token: 'admin-token-' + Date.now()
      });
    } else {
      res.status(401).json({
        success: false,
        error: 'Invalid password'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Login failed',
      message: error.message
    });
  }
});

// Upload Product Image
router.post('/upload', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No image file provided'
      });
    }

    res.json({
      success: true,
      message: 'Image uploaded successfully',
      filename: req.file.filename,
      imagePath: req.file.filename,
      filesize: req.file.size,
      note: 'In production, you would store this in Firebase Cloud Storage'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Image upload failed',
      message: error.message
    });
  }
});

// Add Product
router.post('/products', (req, res) => {
  try {
    if (!isAdminAuthenticated) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized - please login first'
      });
    }

    const { id, name, platform, category, condition, brand, price, oldPrice, image, badge, rating, description, inStock } = req.body;

    // Validate required fields
    if (!id || !name || !price) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: id, name, price'
      });
    }

    // Create new product object
    const newProduct = {
      id,
      name,
      platform,
      category,
      condition,
      brand,
      price: parseFloat(price),
      oldPrice: oldPrice ? parseFloat(oldPrice) : null,
      image,
      badge,
      rating: parseInt(rating) || 4,
      description,
      inStock: inStock !== false
    };

    res.json({
      success: true,
      message: 'Product added successfully',
      product: newProduct,
      note: 'In production, this would be saved to Firebase Firestore'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to add product',
      message: error.message
    });
  }
});

// Update Product
router.put('/products/:id', (req, res) => {
  try {
    if (!isAdminAuthenticated) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized - please login first'
      });
    }

    const productId = req.params.id;
    const updatedData = req.body;

    res.json({
      success: true,
      message: 'Product updated successfully',
      productId,
      updated: updatedData,
      note: 'In production, this would update the product in Firebase Firestore'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update product',
      message: error.message
    });
  }
});

// Delete Product
router.delete('/products/:id', (req, res) => {
  try {
    if (!isAdminAuthenticated) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized - please login first'
      });
    }

    const productId = req.params.id;

    res.json({
      success: true,
      message: 'Product deleted successfully',
      productId,
      note: 'In production, this would delete from Firebase Firestore'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete product',
      message: error.message
    });
  }
});

// Get Admin Dashboard Stats
router.get('/stats', (req, res) => {
  try {
    res.json({
      success: true,
      stats: {
        totalProducts: 36,
        totalOrders: 0,
        totalRevenue: 0,
        lastUpdate: new Date()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch stats',
      message: error.message
    });
  }
});

module.exports = router;
