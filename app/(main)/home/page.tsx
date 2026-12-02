import LocalizedPage from "@/app/components/i18n/localized-page"
import Categories from "./components/categories"
import FaqSection from "./components/faq-section"
import FeaturesStrip from "./components/features-strip"
import LandingHomePage from "./components/landing"
import Newsletter from "./components/newsletter"
import OurProducts from "./components/our-products"
import RoomsSection from "./components/rooms-section"
import SpecialOffer from "./components/special-offer"
import Testimonials from "./components/testimonials"

export default function HomePage() {
  return (
    <LocalizedPage>
      <LandingHomePage />
      <FeaturesStrip />
      <Categories />
      <OurProducts />
      <RoomsSection />
      <SpecialOffer />
      <Testimonials />
      <FaqSection />
      <Newsletter />
    </LocalizedPage>
  )
}
