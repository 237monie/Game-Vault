========================================================================
                     GAME STORE - README
                 HTML/CSS/JavaScript E-Commerce Site
========================================================================

OVERVIEW
========
Game Store is a complete gaming e-commerce website built with HTML, CSS, and
plain JavaScript. No frameworks, no backend server needed. Upload to any host
and open index.html in a browser to start!

QUICK START
===========
1. Open index.html in your web browser
2. Browse products, add to cart, checkout
3. All data stored in browser's localStorage (cart, wishlist)

FOLDER STRUCTURE
================
blaise/
├── index.html                 (Homepage - START HERE)
├── css/
│   └── style.css             (All styling & CSS variables)
├── js/
│   ├── products.js           (Product database - 40+ products)
│   └── main.js               (All JavaScript functionality)
├── images/
│   ├── logo/                 (logo.png)
│   ├── banners/              (banner1.jpg, banner2.jpg, banner3.jpg - 1920x600)
│   ├── products/             (Product images - named by product ID)
│   ├── categories/           (Category images)
│   └── brands/               (Brand logos)
└── README.txt                (This file)

PAGES INCLUDED
==============
[*] index.html                  - Homepage with hero slider, carousels
[*] playstation.html            - PlayStation products
[*] xbox.html                   - Xbox products
[*] nintendo.html               - Nintendo products
[*] pc-gaming.html              - PC gaming products
[*] accessories.html            - Gaming accessories
[*] deals.html                  - Deals with countdown timer
[*] pre-owned.html              - Pre-owned gaming products
[*] trade-in.html               - Trade-in form (sends to WhatsApp)
[*] collectibles.html           - Collectibles & retro items
[*] retro.html                  - Retro gaming products
[*] digital-store.html          - Gift cards & game passes
[*] new-upcoming.html           - New & upcoming releases
[*] product.html                - Single product detail page (uses ?id=)
[*] cart.html                   - Shopping cart
[*] checkout.html               - Checkout form (sends order to WhatsApp)
[*] account.html                - User account dashboard
[*] rewards.html                - Rewards program info
[*] about.html                  - About us
[*] contact.html                - Contact form
[*] faq.html                    - Frequently asked questions
[*] shipping-returns.html       - Shipping & returns policy
[*] privacy.html                - Privacy policy
[*] terms.html                  - Terms of service
[*] store-locator.html          - Store locations

CUSTOMIZATION GUIDE
===================

1. CHANGE PRODUCTS (Most Important)
   ───────────────────────────────
   File: js/products.js

   HOW TO ADD A PRODUCT:
   • Open js/products.js
   • Find the PRODUCTS array
   • Copy any existing product object
   • Change the values:
     - id: unique identifier (e.g., 'ps5-hogwarts')
     - name: product name
     - platform: 'PlayStation', 'Xbox', 'Nintendo', 'PC', or null
     - category: 'Consoles', 'Games', 'Accessories', etc.
     - price: in USD with .99 ending
     - oldPrice: crossed-out price (for sales/pre-owned)
     - image: filename in /images/products/
     - badge: 'New', 'Sale', 'Pre-order', 'Pre-owned', or null
     - rating: 1-5 stars
     - inStock: true or false

   EXAMPLE:
   {
     id: 'ps5-spiderman3',
     name: 'Marvel\'s Spider-Man 3 (PS5)',
     platform: 'PlayStation',
     category: 'Games',
     condition: 'new',
     brand: 'Sony',
     price: 69.99,
     oldPrice: null,
     image: 'ps5-spiderman3.jpg',
     badge: 'New',
     rating: 5,
     description: 'The next Spider-Man adventure on PS5.',
     inStock: true
   }

   After adding a product:
   • Upload image to /images/products/ with matching name
   • Image can be any size (CSS handles scaling)
   • If image missing, placeholder shows automatically

2. CHANGE PRICES
   ──────────────
   File: js/products.js
   • Find product in PRODUCTS array
   • Change 'price' value (must end in .99)
   • For pre-owned: set 'oldPrice' to new price
   • Changes appear instantly everywhere on the site!

3. CHANGE COLORS & STYLING
   ────────────────────────
   File: css/style.css
   • At top of file: CSS VARIABLES section
   • Change these values:
     --primary-color: #ff6b35          (Orange - buttons, accents)
     --secondary-color: #1a1a2e        (Dark - header/footer)
     --accent-dark: #0f3460            (Darker shade)
     --text-dark: #1a1a1a              (Text color)
     --success: #28a745                (Green)
     --warning: #ffc107                (Yellow)
     --danger: #dc3545                 (Red)

   NO CSS EDITING NEEDED - all colors use variables!

4. CHANGE FONTS
   ─────────────
   File: css/style.css
   • Variables:
     --font-heading: 'Poppins' (headings)
     --font-body: 'Inter' (body text)
   • Fonts imported from Google Fonts
   • Change to: 'Arial', 'Helvetica', 'Georgia', etc.

5. CHANGE WHATSAPP NUMBER
   ──────────────────────
   SEARCH FOR: +237651810593
   REPLACE WITH: +your-whatsapp-number

   Files to update:
   • css/style.css (1 place)
   • js/main.js (3 places)
   • All HTML files using WhatsApp links

   TIP: Use Find & Replace (Ctrl+H) in any text editor!

6. CHANGE BRAND NAME
   ──────────────────
   SEARCH FOR: "Game Store"
   REPLACE WITH: "Your Brand Name"

   Or update specific files:
   • index.html <title>
   • css/style.css (logo styling)
   • js/main.js (renderHeader function)

7. CHANGE IMAGES
   ──────────────
   Required image folders:
   • /images/logo/ → logo.png
   • /images/banners/ → banner1.jpg, banner2.jpg, banner3.jpg (1920x600)
   • /images/products/ → product images (by product ID, e.g., ps5-spiderman2.jpg)
   • /images/categories/ → category images
   • /images/brands/ → brand logos

   Tips:
   • Banner images: 1920x600px for best quality
   • Product images: 600x600px square (CSS handles resize)
   • Any size works - CSS uses object-fit: cover
   • Missing image? Placeholder shown automatically
   • Optimize images for web (reduce file size)

8. CHANGE PRODUCT FILTERING OPTIONS
   ─────────────────────────────────
   File: js/products.js
   • filterProducts() function handles filtering
   • Add/remove filter options in product objects
   • Example new filter: 'genre: "Action"'

FEATURES EXPLAINED
==================

CART & WISHLIST
• Stored in browser's localStorage
• Persists even if user closes browser
• Clear by opening browser dev tools:
  localStorage.removeItem('gamestore-cart')
  localStorage.removeItem('gamestore-wishlist')

CHECKOUT SYSTEM
• Order form in checkout.html
• Clicking "Send Order" opens WhatsApp with formatted message
• Includes all order details, prices, customer info
• Order is NOT saved anywhere - customer must have WhatsApp

SEARCH FUNCTIONALITY
• Live search on homepage search bar
• Searches product names and descriptions
• Results update as you type

FILTERS & SORTING
• Filter by: Platform, Category, Brand, Condition, Price
• Sort by: Newest, Price Low-to-High, Price High-to-Low, Popular
• Works on category pages (PlayStation, Xbox, etc.)

COUNTDOWN TIMER
• Shows on Deals page
• Updates every second
• Counts down 24 hours from page load

MOBILE RESPONSIVE
• Hamburger menu on mobile (< 768px)
• All pages mobile-friendly
• Touch-friendly buttons and inputs
• Tested on phones, tablets, desktops

HOSTING & DEPLOYMENT
====================

UPLOAD INSTRUCTIONS:

1. NETLIFY (Recommended - Free & Easy)
   • Drag & drop 'blaise' folder to netlify.com
   • Site goes live instantly!
   • Free HTTPS included

2. GITHUB PAGES (Free)
   • Push all files to GitHub
   • Enable GitHub Pages in settings
   • Site: github.com/username/blaise

3. CPANEL (Shared Hosting)
   • Upload files via FTP/File Manager
   • Extract ZIP file on server
   • Access via yourdomain.com

4. ANY HOST (Literally Any Hosting)
   • Upload files via FTP
   • No server-side processing needed
   • No database needed
   • Works everywhere!

BROWSER COMPATIBILITY
=====================
[*] Chrome (latest)
[*] Firefox (latest)
[*] Safari (latest)
[*] Edge (latest)
[*] Mobile browsers (iOS Safari, Chrome Mobile)

BROWSER FEATURES USED
=====================
[*] localStorage (for cart & wishlist)
[*] CSS Grid & Flexbox (layout)
[*] ES6 JavaScript (classes, arrow functions)
[*] Fetch API (not used - no backend)

CUSTOMIZATION TIPS
==================

1. CHANGE CURRENCY
   Only USD ($) is used throughout.
   To change to EUR or other currency:
   • Find formatPrice() in js/main.js
   • Change: return '$' + price...
   • To: return '€' + price... (or your currency)

2. CHANGE SITE TITLE & META
   Update in every HTML file:
   • <title> tag
   • <meta description> tag

3. CHANGE FOOTER TEXT & LINKS
   File: js/main.js → renderFooter() function

4. CHANGE HEADER ANNOUNCEMENT
   File: index.html → announcement-bar div

5. DISABLE FEATURES
   • To hide WhatsApp button: Hide .whatsapp-float in CSS
   • To hide newsletter: Remove newsletter section from HTML
   • To hide trade-in: Remove trade-in.html link

TROUBLESHOOTING
===============

CART NOT SAVING?
• Check localStorage is enabled in browser
• Try different browser
• Clear browser cache

IMAGES NOT SHOWING?
• Check folder structure is correct
• Verify image filenames match product IDs
• Check file extensions (.jpg vs .png)
• Use absolute path /images/products/

STYLES NOT APPLYING?
• Clear browser cache (Ctrl+Shift+Delete)
• Check CSS file path in HTML <link> tag
• Verify css/style.css exists

PRODUCTS NOT SHOWING?
• Check js/products.js has products
• Check PRODUCTS array syntax
• Open browser console (F12) for errors
• Verify product image files exist

WHATSAPP LINKS NOT WORKING?
• Verify phone number format: +country-code-number
• Test link: https://wa.me/237651810593
• User must have WhatsApp installed

PERFORMANCE TIPS
================
• Optimize images (use TinyPNG or similar)
• Minify CSS/JS for production
• Use CDN for images
• Cache static assets
• Lazy load product images

SECURITY NOTES
==============
• No sensitive data stored (localStorage only)
• No backend vulnerabilities
• All data user-entered stays in browser
• Payment info goes directly to WhatsApp
• No database to hack
• HTTPS recommended but not required for static site

SCALING UP
==========
If you outgrow this setup:
1. Add backend for real cart/payments
2. Add database (Firebase, MongoDB, etc.)
3. Add real payment processor (Stripe, PayPal)
4. Add order management system
5. Add customer accounts & order history

SUPPORT
=======
Questions or issues?
• Check FAQ.html on the site
• Test in different browser
• Check browser console for errors
• Verify folder structure
• Look for missing images/files

CREDITS & LICENSE
=================
Built with:
• HTML5
• CSS3 (Variables, Grid, Flexbox)
• JavaScript ES6
• Google Fonts (Poppins, Inter)

Free to use, modify, and distribute!

CHANGELOG
=========
v1.0 (Initial Release)
✓ 25+ HTML pages
✓ 40+ sample products
✓ Full shopping cart
✓ WhatsApp integration
✓ Responsive design
✓ LocalStorage persistence
✓ Product filters & search
✓ Countdown timers
✓ Trade-in form
✓ All styling included

========================================================================
Happy selling! Need help? Visit the site and check FAQ or contact us
on WhatsApp at +237 651810593
========================================================================
