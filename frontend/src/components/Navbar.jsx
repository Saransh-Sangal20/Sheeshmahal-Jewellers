import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logo from "@/assets/logo.png";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
    { name: "Live Rates", path: "/rates" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Location", path: "/location" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-lg shadow-sm border-b border-stone-200/80"
            : "bg-white/85 backdrop-blur-md border-b border-stone-100"
        }`}
        data-testid="navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex relative items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 sm:gap-2.5 group min-w-0"
              data-testid="navbar-logo"
              aria-label="Sheeshmahal Jewellers home"
            >
              <img
                src={logo}
                alt="Sheeshmahal Jewellers logo - best jewellery shop in Varanasi"
                className="h-11 sm:h-14 md:h-16 w-auto flex-shrink-0 rounded-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="flex flex-col sm:flex-row sm:items-baseline leading-none truncate">
                <span className="font-serif text-lg sm:text-2xl lg:text-3xl font-semibold text-stone-900 tracking-tight">
                  Sheeshmahal
                </span>
                <span className="text-amber-600 font-serif text-sm sm:text-lg lg:text-2xl font-semibold sm:ml-1.5 lg:ml-2">
                  Jewellers
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-5 xl:gap-7">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    data-testid={`nav-link-${link.name.toLowerCase()}`}
                    className={`relative py-2 uppercase tracking-widest text-xs font-semibold transition-colors duration-300 ${
                      active
                        ? "text-amber-600"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-amber-600 transition-transform duration-300 origin-center ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                );
              })}

              <Button
                asChild
                className="rounded-full bg-stone-900 text-stone-50 hover:bg-amber-600 hover:text-white px-5 py-2 h-9 text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-sm"
              >
                <a href="tel:+919839555066">
                  <Phone className="w-3.5 h-3.5 mr-1.5" />
                  Call Us
                </a>
              </Button>
            </div>

            {/* Mobile & Tablet Menu */}
            <div className="flex items-center gap-2 lg:hidden">
              <Button
                asChild
                className="hidden sm:inline-flex rounded-full bg-stone-900 text-stone-50 hover:bg-amber-600 hover:text-white px-4 py-2 h-9 text-xs uppercase tracking-widest font-semibold transition-all duration-300"
              >
                <a href="tel:+919839555066">
                  <Phone className="w-3.5 h-3.5 mr-1.5" />
                  Call Us
                </a>
              </Button>
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full hover:bg-stone-100"
                    data-testid="mobile-menu-button"
                    aria-label="Open menu"
                  >
                    <Menu className="h-6 w-6 text-stone-900" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[85vw] max-w-[320px] bg-stone-50 rounded-l-2xl flex flex-col justify-between overflow-y-auto">
                  <div className="flex flex-col gap-6 mt-10">
                    <div className="flex items-center gap-3 pb-4 border-b border-stone-200">
                      <img
                        src={logo}
                        alt="Sheeshmahal Jewellers logo"
                        className="h-12 w-12 rounded-full object-contain bg-white p-0.5 shadow-sm flex-shrink-0"
                      />
                      <div className="font-serif text-xl font-semibold text-stone-900 leading-tight">
                        Sheeshmahal
                        <span className="block text-amber-600 text-lg font-semibold">
                          Jewellers
                        </span>
                      </div>
                    </div>
                    <nav className="flex flex-col gap-2">
                      {navLinks.map((link) => {
                        const active = isActive(link.path);
                        return (
                          <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            data-testid={`mobile-nav-link-${link.name.toLowerCase()}`}
                            className={`uppercase tracking-widest text-sm font-medium px-4 py-3 rounded-xl transition-all duration-200 ${
                              active
                                ? "bg-stone-900 text-amber-400 font-semibold"
                                : "text-stone-700 hover:bg-stone-200/60 hover:text-stone-900"
                            }`}
                          >
                            {link.name}
                          </Link>
                        );
                      })}
                    </nav>
                  </div>

                  {/* Mobile Quick Actions */}
                  <div className="pt-6 border-t border-stone-200 space-y-3">
                    <p className="text-xs text-stone-500 leading-relaxed">
                      Sheeshmahal Chauraha, Near Rani Sati Mandir, Varanasi
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        asChild
                        className="rounded-full bg-stone-900 text-white hover:bg-amber-600 text-xs uppercase tracking-wider"
                      >
                        <a href="tel:+919839555066">
                          <Phone className="w-3.5 h-3.5 mr-1.5" />
                          Call
                        </a>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="group rounded-full border-stone-300 bg-white text-stone-900 hover:bg-amber-600 hover:text-white hover:border-amber-600 text-xs uppercase tracking-wider transition-all duration-300"
                      >
                        <a
                          href="https://wa.me/919194055066"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="w-3.5 h-3.5 mr-1.5 text-amber-600 group-hover:text-white transition-colors" />
                          WhatsApp
                        </a>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
  );
};

export default Navbar;
