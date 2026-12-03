import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { Instagram, Youtube, Phone, Mail, MapPin, ArrowUp, MessageSquare } from "lucide-react";
import { getWhatsAppUrl, WHATSAPP_DISPLAY, GENERAL_ENQUIRY_MESSAGE, GYM_EMAIL } from "../utils/whatsapp";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-x-hidden border-t border-white/10 bg-[#080808] px-4 pt-16 pb-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* 4-Column Desktop / 2-Column Tablet / 1-Column Mobile Grid */}
        <div className="grid grid-cols-1 items-start gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-[1.15fr_0.75fr_0.9fr_1.2fr] xl:gap-x-12">
          {/* Column 1: Brand Section */}
          <div className="min-w-0 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <img
                src={logo}
                alt="Mohan Gym Chennimalai logo"
                className="h-11 w-11 shrink-0 rounded-full border border-white/20 object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
              <div className="leading-none">
                <p className="font-display text-base font-bold tracking-[0.2em] text-white">
                  MOHAN GYM
                </p>
                <p className="mt-1 text-[9px] font-medium tracking-[0.28em] text-accent">
                  PERFORMANCE CLUB
                </p>
              </div>
            </Link>

            <p className="max-w-xs text-[13px] leading-relaxed text-white/60">
              The premier strength, physique conditioning, and transformation sanctuary in Chennimalai. Built for athletes and individuals serious about lasting performance.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="#instagram"
                aria-label="Follow Mohan Gym on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition duration-200 hover:border-accent hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#youtube"
                aria-label="Watch Mohan Gym on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition duration-200 hover:border-accent hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={getWhatsAppUrl(GENERAL_ENQUIRY_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                title="Chat on WhatsApp"
                aria-label="Chat on WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition duration-200 hover:border-accent hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <MessageSquare className="h-4 w-4" />
              </a>
              <a
                href="tel:+919486882451"
                aria-label="Call Mohan Gym"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition duration-200 hover:border-accent hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="min-w-0">
            <h4 className="mb-5 font-display text-[11px] font-bold uppercase tracking-[0.25em] text-white/50">
              QUICK LINKS
            </h4>
            <ul className="space-y-3 text-[13px] text-white/70">
              <li>
                <a href="#home" className="inline-block transition-colors duration-200 hover:text-accent">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="inline-block transition-colors duration-200 hover:text-accent">
                  About Mohan Gym
                </a>
              </li>
              <li>
                <a href="#programs" className="inline-block transition-colors duration-200 hover:text-accent">
                  Programs
                </a>
              </li>
              <li>
                <a href="#facilities" className="inline-block transition-colors duration-200 hover:text-accent">
                  Facilities &amp; Features
                </a>
              </li>
              <li>
                <a href="#trainers" className="inline-block transition-colors duration-200 hover:text-accent">
                  Trainers
                </a>
              </li>
              <li>
                <a href="#membership" className="inline-block transition-colors duration-200 hover:text-accent">
                  Membership Plans
                </a>
              </li>
              <li>
                <a href="#contact" className="inline-block transition-colors duration-200 hover:text-accent">
                  Contact &amp; Location
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Club Hours */}
          <div className="min-w-0">
            <h4 className="mb-5 font-display text-[11px] font-bold uppercase tracking-[0.25em] text-white/50">
              CLUB HOURS
            </h4>
            <div className="space-y-4 text-[13px] leading-relaxed">
              {/* Weekday Schedule */}
              <div className="space-y-1.5 border-b border-white/10 pb-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
                  Mon – Sat <span className="text-accent/80">(Two Sessions)</span>
                </p>
                <p className="font-medium text-white">5:00 AM – 9:00 AM</p>
                <p className="font-medium text-white">5:00 PM – 9:00 PM</p>
              </div>

              {/* Sunday Schedule */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
                  Sunday (Morning Only)
                </p>
                <p className="font-medium text-accent">5:00 AM – 9:00 AM</p>
                <p className="text-xs text-white/45">Evening: Closed</p>
              </div>
            </div>
          </div>

          {/* Column 4: Club Location & Direct Contact */}
          <div className="min-w-0">
            <h4 className="mb-5 font-display text-[11px] font-bold uppercase tracking-[0.25em] text-white/50">
              CLUB LOCATION
            </h4>
            <ul className="space-y-3.5 text-[13px] text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <address className="not-italic leading-relaxed text-white/75">
                  <span className="block">Chennimalai SAI CSR Complex,</span>
                  <span className="block">133/5, Kizhakku Pudhu Veethi,</span>
                  <span className="block">Chennimalai - 638051,</span>
                  <span className="block">Tamil Nadu, India.</span>
                </address>
              </li>

              <li className="flex items-center gap-3 pt-0.5">
                <MessageSquare className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href={getWhatsAppUrl(GENERAL_ENQUIRY_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white/85 transition-colors duration-200 hover:text-accent"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href="tel:+919486882451"
                  className="transition-colors duration-200 hover:text-accent"
                >
                  Call: {WHATSAPP_DISPLAY}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href={`mailto:${GYM_EMAIL}`}
                  className="break-all transition-colors duration-200 hover:text-accent sm:break-normal"
                >
                  {GYM_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/45 sm:flex-row">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} MOHAN GYM Performance Club. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-2 text-white/60 transition-colors duration-200 hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-[#080808]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
