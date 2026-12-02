# GameVault Development Guide

## Project Setup and Development Workflow

### Prerequisites

- Node.js 18+ (recommended: 20 LTS)
- npm 9+ or yarn 3+
- Git
- Supabase account (free tier available)
- Stripe account (test mode)

### Initial Setup

```bash
# Clone repository
git clone <repository-url>
cd gaming-store

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Set up environment variables
# Edit .env.local with your credentials
```

### Development Server

```bash
npm run dev
```

The application will be available at http://localhost:3000

### Production Build

```bash
npm run build
npm start
```

## Project Phases

### ✅ PHASE 1: Project Setup & Design System
**Status**: In Progress

**Completed**:
- Next.js 14 project initialization
- TypeScript configuration
- Tailwind CSS setup with custom theme
- Design system with Liquid Glass effects
- Color palette implementation
- Global styles and animations

**Components Created**:
- Navbar (responsive with mobile menu)
- Footer (with social links)
- HeroSection (with animations)
- ShopByPlatform (category cards)
- BestSellers (product carousel)
- ProductCard (reusable product component)

**Files**:
- `app/layout.tsx` - Root layout
- `app/globals.css` - Global styles
- `tailwind.config.ts` - Tailwind configuration
- `components/navbar/Navbar.tsx` - Navigation
- `components/footer/Footer.tsx` - Footer
- `components/home/*` - Homepage sections
- `components/products/ProductCard.tsx` - Product card

**Tests Performed**:
- Project builds without errors
- Components render correctly
- Responsive design verified
- Animations function smoothly

### 🔄 PHASE 2: Frontend Development
**Next Priority**:
- Complete homepage sections
- Product listing page filters
- Product details page complete implementation
- Shopping cart UI refinement
- Mobile responsiveness optimization

### 🔄 PHASE 3: Product Catalog
**Planned**:
- Product gallery implementation
- Advanced filtering system
- Search functionality
- Sorting options
- Product comparison

### 🔄 PHASE 4: Database Integration
**Planned**:
- Supabase PostgreSQL setup
- 40-product seed data
- Database queries implementation
- Product API endpoints
- Image optimization

### 🔄 PHASE 5: Cart & Persistence
**Planned**:
- Zustand cart store refinement
- LocalStorage persistence
- Cart notifications
- Quantity management
- Cart icons update

### 🔄 PHASE 6: Authentication
**Planned**:
- Supabase Auth setup
- User registration
- Login/logout
- Password reset
- User profile
- Order history

### 🔄 PHASE 7: Stripe Integration
**Planned**:
- Stripe checkout session
- Payment processing
- Order creation
- Webhook handling
- Payment verification
- Error handling

### 🔄 PHASE 8: Digital Products
**Planned**:
- Digital code management
- Code delivery system
- Order confirmation emails
- Code redemption

### 🔄 PHASE 9: Admin Dashboard
**Planned**:
- Admin authentication
- Product management
- Inventory tracking
- Order management
- Analytics dashboard

### 🔄 PHASE 10: Testing & Deployment
**Planned**:
- Unit tests
- Integration tests
- E2E tests
- Vercel deployment
- Performance optimization
- Security audit

## Development Standards

### Code Style

- Use TypeScript for all files
- Follow React functional components pattern
- Use `'use client'` for client components
- Proper type definitions for props

### Component Structure

```tsx
'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface ComponentProps {
  children?: ReactNode
  className?: string
}

export function MyComponent({ children, className }: ComponentProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
```

### Styling

- Use Tailwind CSS classes
- Apply custom utilities from `app/globals.css`
- Use design system colors (primary, secondary, accent)
- Maintain glass effect consistency
- Keep animations smooth and purposeful

### Database

- Use Supabase JavaScript client
- Implement Row Level Security
- Server-side validation for critical operations
- Never trust client-side prices
- Verify inventory before orders

### API Routes

- Use Next.js API routes in `app/api/`
- Validate all inputs on the server
- Secure sensitive operations
- Return proper error codes
- Document endpoint requirements

## File Structure

```
gaming-store/
├── app/
│   ├── api/                 # API routes
│   ├── cart/               # Shopping cart page
│   ├── checkout/           # Checkout page
│   ├── products/           # Product pages
│   ├── account/            # User account
│   ├── admin/              # Admin area
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles
├── components/
│   ├── navbar/
│   ├── footer/
│   ├── home/              # Homepage sections
│   ├── products/          # Product components
│   ├── cart/              # Cart components
│   └── admin/             # Admin components
├── lib/
│   └── supabase.ts        # Supabase client
├── store/
│   └── cartStore.ts       # Zustand store
├── types/
│   └── index.ts           # Type definitions
├── utils/
│   └── formatting.ts      # Utility functions
├── public/                # Static assets
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── tailwind.config.ts     # Tailwind config
└── next.config.js         # Next.js config
```

## Common Tasks

### Adding a New Page

1. Create folder in `app/`
2. Create `page.tsx` file
3. Add TypeScript types if needed
4. Import components
5. Test on dev server

### Adding a New Component

1. Create file in `components/`
2. Use `'use client'` for interactive components
3. Create TypeScript interface for props
4. Use Framer Motion for animations
5. Apply Tailwind CSS classes
6. Export component

### Updating Styles

1. Add utilities in `app/globals.css` within `@layer components`
2. Update Tailwind config for new colors/effects
3. Use custom utilities in components
4. Keep consistent with design system

### Database Changes

1. Update SQL schema in `DATABASE_SETUP.md`
2. Run migrations in Supabase
3. Update TypeScript types in `types/index.ts`
4. Test queries before using in components

## Debugging

### Development Issues

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check for TypeScript errors
npm run build

# View dev server logs
npm run dev
```

### Database Issues

- Check Supabase dashboard for errors
- Verify RLS policies are enabled
- Test queries in Supabase SQL editor
- Check API key validity

### Payment Issues

- Use Stripe test mode cards
- Check webhook logs
- Verify webhook endpoint is reachable
- Test with sample data

## Performance Tips

- Use next/image for product images
- Implement lazy loading
- Optimize bundle size
- Monitor Core Web Vitals
- Use code splitting

## Security Checklist

- [ ] Never expose API keys to frontend
- [ ] Validate all user input on server
- [ ] Use HTTPS in production
- [ ] Implement CSRF protection
- [ ] Sanitize HTML/JavaScript input
- [ ] Use prepared statements for DB
- [ ] Verify webhook signatures
- [ ] Rate limit API endpoints
- [ ] Use secure password hashing
- [ ] Implement proper access control

## Deployment Checklist

- [ ] All environment variables set
- [ ] Database migrations completed
- [ ] Stripe webhooks configured
- [ ] SSL certificate installed
- [ ] CI/CD pipeline working
- [ ] All tests passing
- [ ] Performance optimized
- [ ] SEO meta tags added
- [ ] Security headers configured
- [ ] Monitoring set up

## Resources

- **Next.js**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Supabase**: https://supabase.com/docs
- **Stripe**: https://stripe.com/docs
- **Framer Motion**: https://www.framer.com/motion/

## Getting Help

1. Check relevant documentation
2. Search GitHub issues
3. Review DATABASE_SETUP.md for DB issues
4. Check Supabase status page
5. Review Stripe error codes

## Contributing

1. Create feature branch
2. Implement changes
3. Test thoroughly
4. Update documentation
5. Create pull request
6. Address review feedback
7. Merge to main

---

Last Updated: 2026-12-02
