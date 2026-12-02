import type { Metadata } from "next"
import Image from "next/image"
import LandingPages from "@/app/components/layout/landing"
import Advantages from "@/app/components/layout/advantages"
import locationIcon from "../../../public/location.svg"
import phoneIcon from "../../../public/phone.svg"
import timeIcon from "../../../public/timeIcon.svg"
import ContactForm from "./components/form"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Furniro. Find our address, phone numbers and working hours, or send us a message.",
}

const locations = [
  {
    id: 0,
    icon: locationIcon,
    title: "Address",
    lines: ["236 5th SE Avenue, New York NY10000, United States"],
  },
  {
    id: 1,
    icon: phoneIcon,
    title: "Phone",
    lines: ["Mobile: +(84) 546-6789", "Hotline: +(84) 456-6789"],
  },
  {
    id: 2,
    icon: timeIcon,
    title: "Working Time",
    lines: ["Monday-Friday: 9:00 - 22:00", "Saturday-Sunday: 9:00 - 21:00"],
  },
]

export default function ContactPage() {
  return (
    <>
      <LandingPages />

      <section className="container my-12 sm:my-20">
        <div className="text-center mx-auto max-w-[700px] mb-10 sm:mb-16">
          <h1 className="text-[28px] sm:text-[36px] font-semibold">
            Get In Touch With Us
          </h1>
          <p className="text-[14px] sm:text-[16px] font-normal text-[#9F9F9F] mt-2">
            For More Information About Our Product & Services. Please Feel Free
            To Drop Us An Email. Our Staff Always Be There To Help You Out. Do
            Not Hesitate!
          </p>
        </div>

        {/* Mobile: info on top, form under it. From md up: side by side. */}
        <div className="flex flex-col md:flex-row gap-10 lg:gap-20 max-w-[1050px] mx-auto">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-1 md:w-[300px] md:shrink-0 content-start">
            {locations.map((item) => (
              <div className="flex items-start gap-4" key={item.id}>
                <Image
                  src={item.icon}
                  alt=""
                  className="w-6 h-6 mt-1 shrink-0"
                />
                <div>
                  <h2 className="text-[20px] sm:text-[24px] font-medium">
                    {item.title}
                  </h2>
                  {item.lines.map((line) => (
                    <p key={line} className="text-[15px] sm:text-[16px]">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex-1 min-w-0">
            <ContactForm />
          </div>
        </div>
      </section>

      <Advantages />
    </>
  )
}
