import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa6";
import kinetiqLogoWhiteCenter from "../../../public/KinetiQ Logo (white center).avif";
import { SERVICE_PATHS } from "../../lib/service-pages/paths";

const treatmentLinks = [
  { label: "Physiotherapy for Muscle Strain", href: SERVICE_PATHS.muscleStrain },
  { label: "Best Sports Physiotherapist in Gurgaon", href: SERVICE_PATHS.sports },
  { label: "Best Female Physiotherapist in Gurgaon", href: SERVICE_PATHS.female },
];

export default function Footer() {
  return (
    <footer className="bg-[#68628E] text-[#f8f8fe] pt-16">
      
      {/* Main Footer Content */}
      <div className="px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-10 items-start">

          {/* Section 1: Quick Links */}
          <div className="md:col-span-4 lg:col-span-2">
            <h4 className="text-[#ff914D] text-lg font-medium mb-6">
              Quick Links
            </h4>

            {/* UPDATED: Changed flex-col to flex-wrap for mobile, added md:flex-col for desktop */}
            <nav className="flex flex-wrap md:flex-col gap-x-6 gap-y-3 md:gap-4 font-light text-[14px] sm:text-[15px]">
              <Link href="/" className="hover:opacity-70 transition-opacity">
                Home
              </Link>

              <Link
                href="/physiotherapy"
                className="hover:opacity-70 transition-opacity"
              >
                Specialties
              </Link>
              <Link
                href="/treatments"
                className="hover:opacity-70 transition-opacity"
              >
                Treatment
              </Link>

              <Link
                href="/kinetiqSessions"
                className="hover:opacity-70 transition-opacity"
              >
                Sessions
              </Link>

              <Link
                href="/contact"
                className="hover:opacity-70 transition-opacity"
              >
                Contact
              </Link>

              <Link
                href="/about"
                className="hover:opacity-70 transition-opacity"
              >
                About
              </Link>
            </nav>

            {/* Social Icons */}
            <div className="flex items-center gap-5 mt-8 md:mt-10">
              
              <Link
                href="https://www.instagram.com/kinetiqphysiotherapy"
                className="hover:text-[#ff914D] transition-colors "
                target="_blank"
              >
                <FaInstagram size={22} />
              </Link>

              <Link
                href="https://www.linkedin.com/company/kinetiq-physiotherapy/"
                className="hover:text-[#ff914D] transition-colors"
                target="_blank"
              >
                <FaLinkedin size={22} />
              </Link>
            </div>
          </div>
          {/* Section 2: Treatment */}
          <div className="md:col-span-8 lg:col-span-3">
            <h4 className="text-[#ff914D] text-lg font-medium mb-6">
              Treatment
            </h4>
          
            <nav className="flex flex-col gap-3 md:gap-4 font-light text-[14px] sm:text-[15px]">
              {treatmentLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:opacity-70 transition-opacity"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          {/* Section 2: Contact Info */}
          <div className="md:col-span-7 lg:col-span-4 flex flex-col gap-8 font-light text-[14px] sm:text-[15px] pt-1">

            {/* Address 1 */}
            <div className="flex gap-4">
              <MapPin
                className="text-[#ff914D] shrink-0 mt-1"
                size={20}
              />

              <p className="leading-relaxed">
                2nd Floor, F 11 16/17, Golf Course Road, DLF
                <br />
                Phase 1, Sector 27, Gurugram, Haryana 122002
              </p>
            </div>

            {/* Address 2 */}
            <div className="flex gap-4">
              <MapPin
                className="text-[#ff914D] shrink-0 mt-1"
                size={20}
              />

              <p className="leading-relaxed">
                AIPL Joy Central Mall, Sector 65,
                <br />
                Gurugram, Haryana 122101
              </p>
            </div>

            {/* Phone */}
            <div className="flex gap-4 items-center">
              <Phone
                className="text-[#ff914D] shrink-0"
                size={20}
              />

              <a
                  href="tel:+919319606763"
                  className="hover:text-[#ff914D] transition-colors"
                >
                  +91 9319606763
                </a>
            </div>

            {/* Email */}
            <div className="flex gap-4 items-center">
              <Mail
                className="text-[#ff914D] shrink-0"
                size={20}
              />

             <a
  href="mailto:info@kinetiqphysiotherapy.com"
  className="break-all sm:break-normal hover:text-[#ff914D] transition-colors"
>
  info@kinetiqphysiotherapy.com
</a>
            </div>
          </div>

          {/* Section 3: Logo */}
          <div className="md:col-span-5 lg:col-span-3 flex flex-col items-center text-center">

            <div className="relative w-full max-w-[260px] sm:max-w-[320px] md:max-w-[380px] lg:max-w-[450px] aspect-[2/1] mb-3">
              <Image
                src={kinetiqLogoWhiteCenter}
                alt="KinetiQ Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="mt-16 w-full bg-[#373355] px-4 py-5 text-center text-[12px] sm:text-[13px] md:text-[14px] font-light tracking-[0.06em] text-white/80">
        <p>
          Copyright ©️ KINETIQ VENTURES PRIVATE LIMITED - {new Date().getFullYear()}. All Rights Reserved.
          <span className="mx-2 text-white/40">|</span>
          <a
            href="/Kinetiq%20Privacy%20policy.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-colors hover:text-white"
          >
            Privacy Policy
          </a>
        </p>
        
      </div>
    </footer>
  );
}
