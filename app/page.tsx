'use client'

import { HeroSection } from '@/components/home/HeroSection'
import { PS5Consoles } from '@/components/home/PS5Consoles'
import { ShopByPlatform } from '@/components/home/ShopByPlatform'
import { BestSellers } from '@/components/home/BestSellers'
import { Reviews } from '@/components/home/Reviews'

export default function Home() {
  return (
    <>
      <HeroSection />
      <PS5Consoles />
      <ShopByPlatform />
      <BestSellers />
      <Reviews />
    </>
  )
}
