// Products API Routes
// GET all products, GET product by ID

const express = require('express');
const router = express.Router();

// For now, return hardcoded products from the frontend
// Later we'll replace this with Firebase queries

// GET all products
router.get('/', (req, res) => {
  try {
    // Get products from frontend's products.js
    const products = require('../data/products');
    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch products',
      message: error.message
    });
  }
});

// GET product by ID
router.get('/:id', (req, res) => {
  try {
    const products = require('../data/products');
    const product = products.find(p => p.id === req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch product',
      message: error.message
    });
  }
});

// GET products by category
router.get('/category/:category', (req, res) => {
  try {
    const products = require('../data/products');
    const filtered = products.filter(p => p.category === req.params.category);

    res.json({
      success: true,
      count: filtered.length,
      data: filtered
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch products',
      message: error.message
    });
  }
});

// GET products by platform
router.get('/platform/:platform', (req, res) => {
  try {
    const products = require('../data/products');
    const filtered = products.filter(p => p.platform === req.params.platform);

    res.json({
      success: true,
      count: filtered.length,
      data: filtered
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch products',
      message: error.message
    });
  }
});

module.exports = router;
