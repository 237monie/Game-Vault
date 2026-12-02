# GameVault Database Setup Guide

This document outlines the database schema for the GameVault e-commerce application using Supabase PostgreSQL.

## Overview

The database consists of the following tables:
- `profiles` - User profile information
- `categories` - Product categories
- `products` - Product information
- `product_images` - Product images and galleries
- `inventory` - Stock tracking
- `orders` - Customer orders
- `order_items` - Items in each order
- `payments` - Payment records
- `digital_product_codes` - Digital game codes
- `discounts` - Product discounts

## SQL Schema

### 1. Profiles Table

```sql
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  is_admin BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_profiles_email ON public.profiles(email);
CREATE INDEX idx_profiles_is_admin ON public.profiles(is_admin);
```

### 2. Categories Table

```sql
CREATE TABLE public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL UNIQUE,
  slug VARCHAR(255) NOT NULL UNIQUE,
  image_url TEXT,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_categories_slug ON public.categories(slug);
```

### 3. Products Table

```sql
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  original_price NUMERIC(10, 2),
  discount_percentage INTEGER,
  category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE SET NULL,
  platform VARCHAR(100),
  product_type VARCHAR(100),
  condition VARCHAR(50) DEFAULT 'new',
  stock INTEGER NOT NULL DEFAULT 0,
  rating NUMERIC(3, 1) DEFAULT 0,
  sku VARCHAR(100) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_products_category ON public.products(category_id);
CREATE INDEX idx_products_platform ON public.products(platform);
CREATE INDEX idx_products_sku ON public.products(sku);
CREATE INDEX idx_products_created_at ON public.products(created_at);
```

### 4. Product Images Table

```sql
CREATE TABLE public.product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt_text TEXT,
  display_order INTEGER DEFAULT 0,
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_product_images_product ON public.product_images(product_id);
```

### 5. Inventory Table

```sql
CREATE TABLE public.inventory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  reserved INTEGER DEFAULT 0,
  available INTEGER GENERATED ALWAYS AS (quantity - reserved) STORED,
  last_restocked TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_inventory_product ON public.inventory(product_id);
```

### 6. Orders Table

```sql
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status VARCHAR(50) DEFAULT 'pending',
  subtotal NUMERIC(12, 2) NOT NULL,
  shipping_cost NUMERIC(10, 2) DEFAULT 0,
  discount_amount NUMERIC(10, 2) DEFAULT 0,
  total NUMERIC(12, 2) NOT NULL,
  
  -- Shipping Address
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  country VARCHAR(100),
  state VARCHAR(100),
  city VARCHAR(100),
  street_address VARCHAR(255),
  postal_code VARCHAR(20),
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_orders_user ON public.orders(user_id);
CREATE INDEX idx_orders_status ON public.orders(status);
CREATE INDEX idx_orders_created_at ON public.orders(created_at);
```

### 7. Order Items Table

```sql
CREATE TABLE public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_order_items_order ON public.order_items(order_id);
CREATE INDEX idx_order_items_product ON public.order_items(product_id);
```

### 8. Payments Table

```sql
CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  stripe_payment_intent_id VARCHAR(255) NOT NULL UNIQUE,
  amount NUMERIC(12, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  payment_method VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_payments_order ON public.payments(order_id);
CREATE INDEX idx_payments_stripe_id ON public.payments(stripe_payment_intent_id);
```

### 9. Digital Product Codes Table

```sql
CREATE TABLE public.digital_product_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  code VARCHAR(255) NOT NULL UNIQUE,
  is_used BOOLEAN DEFAULT false,
  used_by_user_id UUID REFERENCES public.profiles(id),
  used_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_digital_codes_product ON public.digital_product_codes(product_id);
CREATE INDEX idx_digital_codes_is_used ON public.digital_product_codes(is_used);
```

### 10. Discounts Table

```sql
CREATE TABLE public.discounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  percentage INTEGER NOT NULL,
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_discounts_product ON public.discounts(product_id);
CREATE INDEX idx_discounts_dates ON public.discounts(start_date, end_date);
```

## Row Level Security (RLS) Policies

### Profiles Table

```sql
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Users can read their own profile
CREATE POLICY "Users can read own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Admins can read all profiles
CREATE POLICY "Admins can read all profiles" ON public.profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );
```

### Products Table

```sql
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Everyone can read products
CREATE POLICY "Everyone can read products" ON public.products
  FOR SELECT USING (true);

-- Only admins can insert products
CREATE POLICY "Admins can insert products" ON public.products
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Only admins can update products
CREATE POLICY "Admins can update products" ON public.products
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Only admins can delete products
CREATE POLICY "Admins can delete products" ON public.products
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );
```

### Orders Table

```sql
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Users can read their own orders
CREATE POLICY "Users can read own orders" ON public.orders
  FOR SELECT USING (auth.uid() = user_id);

-- Users can insert their own orders
CREATE POLICY "Users can create orders" ON public.orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Only admins can read all orders
CREATE POLICY "Admins can read all orders" ON public.orders
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Only admins can update order status
CREATE POLICY "Admins can update orders" ON public.orders
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );
```

### Digital Product Codes Table

```sql
ALTER TABLE public.digital_product_codes ENABLE ROW LEVEL SECURITY;

-- Only admins can read unused codes
CREATE POLICY "Admins can read unused codes" ON public.digital_product_codes
  FOR SELECT USING (
    is_used = false AND EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Users can only read their own used codes
CREATE POLICY "Users can read own codes" ON public.digital_product_codes
  FOR SELECT USING (auth.uid() = used_by_user_id);

-- Only admins can insert codes
CREATE POLICY "Admins can insert codes" ON public.digital_product_codes
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );
```

## Supabase Storage Setup

### Product Images Bucket

Create a public bucket for product images:

```
Bucket Name: product-images
Privacy: Public
```

### Avatar Images Bucket

Create a public bucket for user avatars:

```
Bucket Name: avatars
Privacy: Public
```

## Environment Variables

Add these to your `.env.local` file:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## Implementation Notes

1. **Stock Management**: The inventory table tracks reserved stock separately from available stock
2. **Digital Products**: Codes are stored securely and marked as used to prevent reuse
3. **Admin Access**: Only users with `is_admin = true` can modify products and view all orders
4. **Data Relationships**: Foreign keys are set up to maintain referential integrity
5. **Timestamps**: All tables have `created_at` and `updated_at` for tracking
6. **Indexes**: Strategic indexes are created for common queries

## Next Steps

1. Create a Supabase project at https://supabase.com
2. Run all SQL schemas in the Supabase SQL Editor
3. Enable Row Level Security for sensitive tables
4. Create storage buckets for images
5. Configure authentication with email/password
6. Update environment variables in `.env.local`
