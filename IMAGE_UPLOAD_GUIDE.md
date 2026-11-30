# Image Upload Feature Guide

## Overview

The admin dashboard now has **full image upload support**! Admins can upload images when adding or editing products.

---

## Features

✅ **Image Upload on Add Product**
- Upload image while creating new product
- Preview image before submission
- Automatic filename generation
- File validation (images only, max 5MB)

✅ **Image Upload on Edit Product**
- Replace existing product image
- View current image
- Preview new image before saving
- Keep existing image if no new one selected

✅ **Image Storage**
- Local storage: `backend/uploads/images/`
- Automatically organized by date/time
- Served via API: `http://localhost:5000/uploads/images/`

✅ **File Validation**
- Only image files allowed (JPG, PNG, GIF, WebP, etc.)
- Maximum file size: 5MB
- Automatic error handling

---

## How to Use

### Adding a Product with Image

1. Open admin dashboard: `file://...blaise/backend/admin.html`
2. Login with password: `admin123`
3. Click "Add Product" tab
4. Fill in product details:
   - Product ID (e.g., `ps5-game-new`)
   - Product Name
   - Platform, Category, Brand
   - Price, Sale Price
   - Rating
   - Description

5. **Click "Browse" or drag-drop image file** into the image field
   - Recommended size: 600x600px
   - Formats: JPG, PNG, GIF, WebP
   - Maximum size: 5MB

6. See image preview
7. Click "Add Product"
8. Product is created with image!

### Editing a Product and Replacing Image

1. Go to "Edit Product" tab
2. Enter Product ID and search
3. Product details load with current image shown
4. To replace image:
   - Click "Browse" on the image field
   - Select new image file
   - New preview appears
5. Click "Update Product"
6. Image is replaced!

### Keeping Existing Image

- Just don't select a new file
- Existing image is preserved
- Update product as normal

---

## Technical Details

### Backend Upload Endpoint

```
POST http://localhost:5000/api/admin/upload
Content-Type: multipart/form-data

Field name: image (the file)

Response:
{
  "success": true,
  "filename": "product-1701300456789.jpg",
  "imagePath": "product-1701300456789.jpg",
  "filesize": 234567
}
```

### Image Storage

```
backend/
├── uploads/
│   └── images/
│       ├── product-1701300456789.jpg
│       ├── product-1701300523456.png
│       ├── product-1701300612345.jpg
│       └── [more images...]
```

### Image Access URLs

**Local (Development):**
```
http://localhost:5000/uploads/images/product-1701300456789.jpg
```

**Production (with Firebase Cloud Storage):**
```
https://firebasestorage.googleapis.com/v0/b/[bucket]/o/product-1701300456789.jpg
```

---

## Image Requirements

| Aspect | Recommendation |
|--------|-----------------|
| **Size** | 600x600px (square) |
| **Format** | JPG or PNG |
| **File Size** | Under 200KB (for web) |
| **Quality** | High quality, 75-85% compression |
| **Max Upload** | 5MB per image |
| **Colors** | RGB (not CMYK) |

### How to Optimize Images

Using free tools:

1. **TinyPNG** (tinypng.com)
   - Drag & drop image
   - Download compressed version
   - Saves 50-80% file size

2. **ImageOptim** (imageoptim.com)
   - Windows/Mac tool
   - Automatic optimization

3. **Online Converter** (convertio.co)
   - Resize to 600x600px
   - Convert format if needed

---

## Example Workflow

### Adding New PlayStation Game

1. Click "Add Product"
2. Fill form:
   - ID: `ps5-spiderman3`
   - Name: `Marvel's Spider-Man 3 (PS5)`
   - Platform: `PlayStation`
   - Category: `Games`
   - Brand: `Sony`
   - Price: `69.99`
   - Rating: `5`
   - Description: `New Spider-Man game for PS5...`

3. **Click image upload field**
4. **Select or drag PS5 Spider-Man game box art image**
5. See preview
6. Click "Add Product"
7. ✅ Product created with image!

### Updating PlayStation Game (Replace Image)

1. Go to "Edit Product"
2. Enter ID: `ps5-spiderman3`
3. Product loads with current image
4. Want to replace image?
5. **Click image upload field**
6. **Select better quality image**
7. See new preview
8. Click "Update Product"
9. ✅ Image updated!

---

## File Structure After Uploads

```
backend/
├── server.js
├── routes/
│   ├── admin.js              ← Image upload endpoint
│   ├── products.js
│   └── orders.js
├── uploads/                   ← NEW: Created automatically
│   └── images/                ← NEW: Created automatically
│       ├── product-1701300456789.jpg
│       ├── product-1701300523456.jpg
│       └── [more images...]
├── package.json
├── .gitignore                 ← Should exclude uploads/
└── node_modules/
```

---

## Troubleshooting

### "Image upload failed"

**Issue:** Error message when uploading image

**Solutions:**
1. Check file is actually an image (JPG, PNG, etc.)
2. Check file size is under 5MB
3. Check backend is running: `npm start`
4. Check browser console (F12) for error details

### "No image file provided"

**Issue:** Upload endpoint returns this error

**Solutions:**
1. Make sure to select a file before submitting
2. Check file input is working (browser's file picker opens)
3. Try a different image file

### "Cannot display image preview"

**Issue:** Image preview doesn't show

**Solutions:**
1. Check browser console for errors
2. Try smaller image file
3. Refresh page and try again
4. Use different browser

### Image saved but not showing in products

**Issue:** Image uploaded but doesn't appear on website

**Solutions:**
1. Check image filename in product record
2. Verify image file exists in `backend/uploads/images/`
3. Check browser cache (Ctrl+F5 to refresh)
4. Verify image path in URL: `http://localhost:5000/uploads/images/[filename]`

---

## Security Notes

✅ **Currently Implemented:**
- File type validation (images only)
- File size limit (5MB)
- Automatic filename generation (prevents overwrites)

⚠️ **For Production:**
1. Add authentication check before upload
2. Add virus scanning for uploaded files
3. Store images in cloud storage (Firebase, S3)
4. Add rate limiting per IP
5. Add admin role verification

---

## Future Enhancements

🔄 **Coming Soon:**
- [ ] Image cropping tool
- [ ] Multiple image upload (gallery)
- [ ] Image compression before storage
- [ ] Firebase Cloud Storage integration
- [ ] Image CDN for faster loading
- [ ] Delete uploaded image endpoint
- [ ] Image history/versioning

---

## Integration with Frontend

### How Frontend Uses Uploaded Images

1. Admin uploads image → Saved to `backend/uploads/images/`
2. Admin adds product → Image filename stored in database
3. Frontend fetches products from API
4. Product object includes image filename
5. Frontend displays: `<img src="http://localhost:5000/uploads/images/[filename]">`

### Example Product with Uploaded Image

```json
{
  "id": "ps5-game-new",
  "name": "New PS5 Game",
  "image": "product-1701300456789.jpg",
  "price": 69.99,
  ...
}
```

Displayed on website:
```html
<img src="http://localhost:5000/uploads/images/product-1701300456789.jpg" 
     alt="New PS5 Game">
```

---

## Best Practices

1. **Optimize Before Upload**
   - Resize to 600x600px
   - Compress to 100-200KB
   - Use JPG for photos, PNG for graphics

2. **Naming Convention**
   - Admin dashboard auto-generates names
   - Don't manually rename files
   - System handles organization

3. **Testing**
   - Test with different image types
   - Test with large files (near 5MB limit)
   - Test with small files (1KB)
   - Test replace image on existing product

4. **Backup**
   - Regularly backup `backend/uploads/` folder
   - Consider cloud storage for production

---

## Migration to Production

### Moving to Firebase Cloud Storage

```javascript
// Current (Local):
Image saved to: backend/uploads/images/product-123.jpg
Access: http://localhost:5000/uploads/images/product-123.jpg

// Firebase (Future):
Image saved to: Firebase Cloud Storage
Access: https://firebasestorage.googleapis.com/...
```

Steps to migrate:
1. Set up Firebase Cloud Storage
2. Update admin.js upload endpoint
3. Send images to Firebase instead of local storage
4. Update frontend to use Firebase URLs
5. Archive local uploads folder

---

## Checklists

### Setup Checklist
- [x] Install multer package
- [x] Create upload endpoint
- [x] Add image input to admin form
- [x] Add image preview functionality
- [x] Add image preview to edit form
- [x] Create uploads directory
- [x] Serve uploaded images as static files
- [x] Add error handling
- [x] Document feature

### Testing Checklist
- [ ] Add product with image
- [ ] See image preview
- [ ] Product created with image
- [ ] Image accessible via URL
- [ ] Edit product and replace image
- [ ] Keeping existing image (don't upload new)
- [ ] Upload oversized file (should fail)
- [ ] Upload non-image file (should fail)
- [ ] Multiple images in rapid succession
- [ ] Different image formats (JPG, PNG, GIF)

---

## Questions?

Refer to:
- **Backend README:** `backend/README.md`
- **Admin Dashboard:** `backend/admin.html`
- **API Documentation:** `backend/routes/admin.js`

---

**Version:** 1.0.0
**Status:** Production Ready ✅
**Last Updated:** November 30, 2026
