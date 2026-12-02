# GameVault - Premium Gaming E-Commerce Platform

A modern, fully-featured gaming e-commerce website built with Next.js, TypeScript, Tailwind CSS, and Supabase. Featuring a premium Liquid Glass interface, complete product catalog, shopping cart, secure checkout, and admin dashboard.

## 🎮 Features

### For Customers
- **Premium UI/UX**: Liquid Glass design with animations and smooth transitions
- **Product Catalog**: Browse 40+ gaming products across multiple categories
- **Advanced Filtering**: Filter by platform, category, price range, and more
- **Product Search**: Find games, consoles, and accessories quickly
- **Shopping Cart**: Persistent cart with real-time updates
- **Secure Checkout**: Stripe payment integration with server-side validation
- **User Authentication**: Supabase authentication with email verification
- **Order Management**: Track orders and view order history
- **Digital Products**: Secure delivery of digital game codes
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### For Administrators
- **Dashboard**: Overview of sales, orders, and products
- **Product Management**: Add, edit, delete products with image uploads
- **Inventory Management**: Track stock levels in real-time
- **Order Management**: View, update, and manage customer orders
- **Customer Management**: View customer details and purchase history
- **Analytics**: Sales charts and performance metrics
- **Price Management**: Update prices and manage discounts

## 📋 Product Categories

- **PlayStation**: PS5 and PS4 games
- **Xbox**: Xbox Series X/S games
- **Nintendo**: Switch and 3DS games
- **Gaming Consoles**: Latest generation consoles
- **Gaming Accessories**: Controllers, headsets, keyboards, mice
- **Gaming Collectibles**: Figures, merchandise, and collectible items

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** with App Router
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Zustand** for state management (shopping cart)
- **Lucide React** for icons

### Backend
- **Next.js Server Actions** for server-side logic
- **Next.js Route Handlers** for API endpoints
- **Supabase** for backend services

### Database & Storage
- **Supabase PostgreSQL** for data storage
- **Supabase Authentication** for user management
- **Supabase Storage** for product images
- **Row Level Security (RLS)** for data protection

### Payment Processing
- **Stripe** for payment processing
- **Stripe Webhooks** for payment verification

### Deployment
- **Vercel** for hosting and continuous deployment

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Supabase account (free tier available)
- Stripe account (test mode for development)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gaming-store
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Add your credentials to `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

5. Set up the database:
   - Follow the instructions in [DATABASE_SETUP.md](./DATABASE_SETUP.md)
   - Run the SQL migrations in your Supabase dashboard

6. Run the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
gaming-store/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles
│   ├── products/
│   │   ├── page.tsx            # Product catalog
│   │   └── [id]/page.tsx       # Product details
│   ├── cart/page.tsx           # Shopping cart
│   ├── checkout/page.tsx       # Checkout page
│   ├── account/page.tsx        # User account
│   └── admin/page.tsx          # Admin dashboard
├── components/
│   ├── navbar/Navbar.tsx       # Navigation bar
│   ├── footer/Footer.tsx       # Footer
│   ├── home/                   # Homepage components
│   ├── products/               # Product components
│   ├── cart/                   # Cart components
│   └── admin/                  # Admin components
├── lib/
│   └── supabase.ts            # Supabase client
├── store/
│   └── cartStore.ts           # Zustand cart store
├── types/
│   └── index.ts               # TypeScript types
├── utils/
│   └── formatting.ts          # Utility functions
├── public/                    # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## 🏗️ Development Phases

### ✅ Phase 1: Project Setup
- Next.js initialization with TypeScript
- Tailwind CSS configuration
- Design system implementation
- Component structure setup

### 🔄 Phase 2-3: Frontend Development
- Homepage with hero section
- Navigation and layout
- Product catalog and filtering
- Product details page

### 🔄 Phase 4: Database Integration
- Supabase setup
- Product data import (40 products)
- Database query implementation

### 🔄 Phase 5-6: Cart & Authentication
- Zustand store for cart
- Shopping cart UI
- User authentication
- Account dashboard

### 🔄 Phase 7-8: Checkout & Digital Products
- Stripe integration
- Order processing
- Digital code delivery
- Shipping management

### 🔄 Phase 9: Admin Dashboard
- Product management
- Inventory management
- Order management
- Analytics

### 🔄 Phase 10: Testing & Deployment
- Quality assurance
- Vercel deployment
- Performance optimization

## 🔐 Security Features

- **Server-Side Validation**: Prices and stock verified on the server
- **Row Level Security**: Database-level access control
- **Webhook Verification**: Stripe webhooks verified before processing
- **Environment Variables**: Sensitive keys never exposed to frontend
- **HTTPS Only**: All connections encrypted
- **SQL Injection Prevention**: Parameterized queries via Supabase

## 🎨 Design System

### Colors
- **Primary Background**: #080B12
- **Secondary Background**: #111827
- **Primary Accent**: #3B82F6 (Blue)
- **Secondary Accent**: #8B5CF6 (Purple)
- **Text Primary**: #FFFFFF
- **Text Secondary**: #A1A1AA

### Effects
- Liquid Glass backgrounds with blur
- Smooth transitions and animations
- Glowing accents on hover
- Floating elements and parallax

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 🧪 Testing

The application includes:
- Component-level testing
- Integration testing with Supabase
- Payment processing verification
- Mobile responsiveness testing

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## 🌐 Deployment

### Vercel Deployment

The application is configured for seamless deployment to Vercel:

```bash
# Push to GitHub
git push origin main

# Vercel automatically deploys on push
```

### Environment Variables on Vercel

Add these in Vercel dashboard Settings → Environment Variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_SITE_URL`

## 🤝 Contributing

This is a custom project. To contribute:
1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Create a pull request

## 📄 License

Private project - All rights reserved

## 📞 Support

For issues and questions:
1. Check the [DATABASE_SETUP.md](./DATABASE_SETUP.md) for database configuration
2. Review Supabase documentation: https://supabase.com/docs
3. Check Stripe documentation: https://stripe.com/docs
4. Contact support through the website

## 🚦 Getting Help

- **Supabase Issues**: https://github.com/supabase/supabase/issues
- **Next.js Documentation**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Stripe Support**: https://support.stripe.com

---

Built with ❤️ for gaming enthusiasts
