import type { Metadata } from 'next'

import Hero from '@/components/sections/home/Hero'
import Pricing from '@/components/sections/home/Pricing'

export const metadata: Metadata = {
  title: 'Test Website',
  description: 'Welcome to Home',
}

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="pricing">
        <Pricing />
      </section>
    </>
  )
}
