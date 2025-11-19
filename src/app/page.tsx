import Hero from '@/components/sections/home/Hero'
import Productcatalog from '@/components/sections/home/Productcatalog'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="product-catalog">
        <Productcatalog />
      </section>
    </>
  )
}