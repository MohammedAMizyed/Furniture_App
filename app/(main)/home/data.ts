// Language-independent data for the home page sections.
// Each `key` points to translated text in messages/{en,ar}.json under "HomePage".
import bedroomImg from "../../../public/bedroom.svg"
import diningImg from "../../../public/dining.svg"
import livingImg from "../../../public/living.svg"

export const features = [
  { key: "shipping" },
  { key: "warranty" },
  { key: "payment" },
  { key: "support" },
] as const

export const rooms = [
  { key: "living", image: livingImg, count: 48 },
  { key: "bedroom", image: bedroomImg, count: 36 },
  { key: "dining", image: diningImg, count: 24 },
] as const

export const offer = {
  code: "HOME30",
  image: livingImg,
} as const

// Sample reviews for the practice project, not real customers
export const testimonials = [
  { key: "maya", rating: 5 },
  { key: "khaled", rating: 5 },
  { key: "emma", rating: 4 },
] as const

export const faqs = [
  { key: "delivery" },
  { key: "returns" },
  { key: "assembly" },
  { key: "warranty" },
] as const
