'use client'

import { HeroSection } from '@/components/home/HeroSection'
import { ShopByPlatform } from '@/components/home/ShopByPlatform'
import { BestSellers } from '@/components/home/BestSellers'
import { Reviews } from '@/components/home/Reviews'

export default function Home() {
  return (
    <>
      <HeroSection />
      <ShopByPlatform />
      <BestSellers />
      <Reviews />
    </>
  )
}
