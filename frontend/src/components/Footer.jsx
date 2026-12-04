import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Facebook, Instagram, MessageCircle, ArrowUpRight } from "lucide-react";
import logo from "@/assets/logo.png";

export const Footer = () => {
  const whyShopReasons = [
    "Legacy of Trust Since 50+ Years",
    "Trusted by families for generations in Varanasi",
    "Hallmarked Gold & Certified Diamond Jewellery",
    "Premium Jewellery Collection in Varanasi",
    "Perfect for Weddings & Celebrations",
  ];

  return (
    <footer className="bg-stone-900 text-stone-50" data-testid="footer">
      {/* Why Shop Section */}
      <div className="border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16">
          <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-10 text-center">
            Why Shop at <span className="text-amber-500">Sheeshmahal Jewellers</span> in Varanasi?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {whyShopReasons.map((reason, index) => (
              <div
                key={index}
                className="flex flex-col justify-between gap-3 rounded-2xl bg-stone-800/50 border border-stone-800 p-5 text-stone-300 hover:border-amber-500/40 transition-colors"
                data-testid={`why-shop-reason-${index}`}
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-500/15 text-amber-400 font-num text-xs font-bold">
                  0{index + 1}
                </span>
                <p className="text-sm leading-relaxed">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logo}
                alt="Sheeshmahal Jewellers logo"
                className="h-12 w-12 rounded-full object-contain bg-white p-1 shadow-md flex-shrink-0"
              />
              <h4 className="font-serif text-2xl font-semibold leading-tight">
                Sheeshmahal
                <span className="block text-amber-500 text-lg">
                  Jewellers
                </span>
              </h4>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed mb-6">
              A legacy of trust and timeless elegance in the heart of Varanasi, crafting precious memories for generations.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/1AzM9fEE9j/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-stone-800 hover:bg-amber-600 transition-colors duration-300 rounded-full"
                data-testid="social-facebook"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/sheeshmahal__jewellers?igsh=NnhyM3luMDVpOHo2"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-stone-800 hover:bg-amber-600 transition-colors duration-300 rounded-full"
                data-testid="social-instagram"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919839555066"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-stone-800 hover:bg-amber-600 transition-colors duration-300 rounded-full"
                data-testid="social-whatsapp"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="uppercase tracking-widest text-xs font-semibold mb-6 text-stone-300">
              Quick Links
            </h5>
            <nav className="flex flex-col gap-3">
              {[
                { label: "Home", to: "/" },
                { label: "Gallery", to: "/gallery" },
                { label: "Live Gold & Silver Rates", to: "/rates" },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
                { label: "Location", to: "/location" },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-stone-400 hover:text-amber-400 transition-colors text-sm inline-flex items-center gap-1 w-fit group"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Location */}
          <div>
            <h5 className="uppercase tracking-widest text-xs font-semibold mb-6 text-stone-300">
              Visit Us
            </h5>
            <div className="flex items-start gap-3 text-stone-400 mb-4">
              <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm leading-relaxed">
                Sheeshmahal Chauraha,
                <br />
                Nati Imli, Near Rani Sati Mandir,
                <br />
                Varanasi, Uttar Pradesh 221001
              </p>
            </div>
            <a
              href="https://www.google.com/maps/place/Sheeshmahal+Jewellers"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 text-sm underline underline-offset-4"
              data-testid="footer-maps-link"
            >
              View on Google Maps
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Contact & Hours */}
          <div>
            <h5 className="uppercase tracking-widest text-xs font-semibold mb-6 text-stone-300">
              Contact &amp; Hours
            </h5>
            <div className="flex items-center gap-3 text-stone-400 mb-4">
              <Phone className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <a
                href="tel:+919839555066"
                className="text-sm hover:text-amber-400 transition-colors"
                data-testid="footer-phone"
              >
                +91 98395 55066
              </a>
            </div>
            <div className="flex items-start gap-3 text-stone-400">
              <Clock className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm space-y-1">
                <p>Weekdays: 10:00 AM - 9:00 PM</p>
                <p>Sunday: 10:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 text-center space-y-2">
          {/* Copyright */}
          <p className="text-stone-400 text-sm">
            &copy; {new Date().getFullYear()} Sheeshmahal Jewellers. All rights reserved.
          </p>
          {/* Watermark */}
          <p className="text-stone-500 text-xs tracking-wide">
            Crafted by{" "}
            <span className="text-amber-400 font-medium hover:text-amber-300 transition">
              Saransh Sangal
            </span>{" "}
            &amp;{" "}
            <span className="text-amber-400 font-medium hover:text-amber-300 transition">
              Sandeep Kumar
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
