import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation, Compass, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";

const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3606.4567!2d83.0032499!3d25.3271982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e2f04645bedcb%3A0x839f33c7437a3086!2sSheeshmahal%20Jewellers!5e0!3m2!1sen!2sin!4v1704067200000!5m2!1sen!2sin";
const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Sheeshmahal+Jewellers/@25.3222549,82.9551871,13z/data=!4m7!3m6!1s0x398e2f04645bedcb:0x839f33c7437a3086!8m2!3d25.3271982!4d83.0032499!15sCgxzaGVlc2ggbWFoYWxaDiIMc2hlZXNoIG1haGFskgENamV3ZWxyeV9zdG9yZeABAA!16s%2Fg%2F11s1w1g192?coh=164777&entry=tt&shorturl=1";

export const LocationPage = () => {
  return (
    <div className="bg-stone-50 min-h-screen" data-testid="location-page">
      <Seo
        title="Sheeshmahal Jewellers Location in Varanasi"
        description="Find Sheeshmahal Jewellers near Rani Sati Mandir in Varanasi with store hours, phone number, and directions for gold and diamond jewellery shopping."
        keywords={[
          "Sheeshmahal Jewellers location",
          "jewellery near Rani Sati Mandir",
          "gold jewellery Varanasi",
          "diamond jewellery Varanasi",
        ]}
      />
      {/* Hero */}
      <section
        className="relative min-h-[45vh] sm:min-h-[54vh] max-h-[620px] flex items-center overflow-hidden"
        aria-labelledby="location-hero-title"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1721034917345-d17c5405ead0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Sheeshmahal Jewellers showroom in Varanasi near Rani Sati Mandir"
            className="w-full h-full object-cover object-[center_50%]"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-900/60 to-stone-950/80" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center py-14 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-amber-400/30 px-4 py-1.5 uppercase tracking-[0.25em] text-xs text-amber-300 font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Find Us
            </span>

            <h1
              id="location-hero-title"
              className="font-serif text-4xl md:text-5xl text-white font-semibold mb-4"
            >
              Visit Our Store in <span className="text-amber-400">Varanasi</span>
            </h1>

            <p className="text-stone-200 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Located at Sheeshmahal Chauraha, near Rani Sati Mandir — experience Sheeshmahal Jewellers in person and explore our exclusive gold and diamond collection.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-14 sm:py-16 md:py-24 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {/* Info Cards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              {/* Address Card */}
              <div className="rounded-2xl bg-white p-6 border border-stone-200/80 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-stone-900 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-stone-900 font-semibold mb-1.5">
                      Address
                    </h3>
                    <p className="text-stone-600 text-sm leading-relaxed">
                      Sheeshmahal Chauraha,
                      <br />
                      Nati Imli, Near Rani Sati Mandir,
                      <br />
                      Varanasi, Uttar Pradesh 221001
                    </p>
                  </div>
                </div>
              </div>

              {/* Landmark Card */}
              <div className="rounded-2xl bg-amber-50/70 p-5 border border-amber-200/70">
                <div className="flex items-start gap-3">
                  <Compass className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    <span className="font-semibold text-stone-900">Landmark Tip:</span> Right at Sheeshmahal Chauraha in Nati Imli, steps away from Rani Sati Mandir.
                  </p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="rounded-2xl bg-white p-6 border border-stone-200/80 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-stone-900 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-stone-900 font-semibold mb-1">
                      Contact
                    </h3>
                    <a
                      href="tel:+919839555066"
                      className="text-stone-700 hover:text-amber-600 font-medium text-sm transition-colors"
                    >
                      +91 98395 55066
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="rounded-2xl bg-white p-6 border border-stone-200/80 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-stone-900 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-stone-900 font-semibold mb-1.5">
                      Opening Hours
                    </h3>
                    <div className="text-stone-600 text-sm space-y-1">
                      <p>Weekdays: 10:00 AM - 9:00 PM</p>
                      <p>Sunday: 10:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Get Directions & Call Buttons */}
              <div className="pt-2 space-y-3">
                <Button
                  asChild
                  className="rounded-full bg-stone-900 text-stone-50 hover:bg-amber-600 px-8 py-6 uppercase tracking-widest text-xs font-bold w-full transition-all duration-300"
                  data-testid="get-directions-btn"
                >
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation className="w-4 h-4 mr-2" />
                    Get Directions
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="group rounded-full border-stone-300 bg-white text-stone-900 hover:bg-amber-600 hover:text-white hover:border-amber-600 px-8 py-6 uppercase tracking-widest text-xs font-bold w-full transition-all duration-300"
                >
                  <a href="tel:+919839555066">
                    <Phone className="w-4 h-4 mr-2 text-amber-600 group-hover:text-white transition-colors" />
                    Call Showroom
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <div className="h-[320px] sm:h-[400px] lg:h-full lg:min-h-[480px] rounded-3xl overflow-hidden border border-stone-200 shadow-lg bg-stone-200">
                <iframe
                  src={GOOGLE_MAPS_EMBED}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sheeshmahal Jewellers Location"
                  data-testid="google-maps-iframe"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LocationPage;
