import Image from "next/image";
import { Phone, Mail, MapPin, Share2 } from "lucide-react";

const services = [
  "Driveway & Concrete",
  "House Soft Washing",
  "Roof Cleaning",
  "Deck & Patio",
  "Commercial Cleaning",
  "Fence & Walls",
];

const areas = [
  "Inner West",
  "Northern Beaches",
  "Eastern Suburbs",
  "North Shore",
  "Western Sydney",
  "Sutherland Shire",
];

export function Footer() {
  return (
    <footer className="bg-pb-dark border-t border-white/8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Image
              src="/logo.png"
              alt="PowerBlast Pressure Cleaning"
              width={180}
              height={44}
              className="h-10 w-auto mb-5"
            />
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              Sydney's trusted pressure cleaning specialists. Professional
              results, honest pricing, guaranteed satisfaction.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-white/8 flex items-center justify-center hover:bg-pb-cyan/20 hover:text-pb-cyan text-white/50 transition-all duration-200 text-xs font-bold"
              >
                f
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-white/8 flex items-center justify-center hover:bg-pb-cyan/20 hover:text-pb-cyan text-white/50 transition-all duration-200"
              >
                <Share2 size={14} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-[600] text-sm mb-5 font-[family-name:var(--font-display)] tracking-wide uppercase">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-white/40 hover:text-white/70 text-sm transition-colors duration-150"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-[600] text-sm mb-5 font-[family-name:var(--font-display)] tracking-wide uppercase">
              Service Areas
            </h4>
            <ul className="space-y-3">
              {areas.map((area) => (
                <li key={area}>
                  <a
                    href="#areas"
                    className="text-white/40 hover:text-white/70 text-sm transition-colors duration-150"
                  >
                    {area}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-[600] text-sm mb-5 font-[family-name:var(--font-display)] tracking-wide uppercase">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:0412345678"
                  className="flex items-start gap-3 text-white/40 hover:text-white/70 transition-colors duration-150 group"
                >
                  <Phone size={15} className="text-pb-cyan mt-0.5 shrink-0" />
                  <span className="text-sm">0412 345 678</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@powerblastcleaning.com.au"
                  className="flex items-start gap-3 text-white/40 hover:text-white/70 transition-colors duration-150"
                >
                  <Mail size={15} className="text-pb-cyan mt-0.5 shrink-0" />
                  <span className="text-sm break-all">info@powerblastcleaning.com.au</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/40">
                  <MapPin size={15} className="text-pb-cyan mt-0.5 shrink-0" />
                  <span className="text-sm">Sydney, NSW, Australia</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} PowerBlast Pressure Cleaning. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/25 hover:text-white/50 text-xs transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/25 hover:text-white/50 text-xs transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
