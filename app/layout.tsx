import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/navbar/Navbar'
import { Footer } from '@/components/footer/Footer'

export const metadata: Metadata = {
  title: 'GameVault - Premium Gaming E-Commerce',
  description: 'Your ultimate destination for gaming products - consoles, games, controllers, and accessories.',
  openGraph: {
    title: 'GameVault - Premium Gaming E-Commerce',
    description: 'Your ultimate destination for gaming products',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background-primary text-text-primary antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
