import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Star,
  Send,
  MessageCircle,
  CalendarCheck,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Seo from "@/components/Seo";

const WHATSAPP_NUMBER = "919194055066";

export const ContactPage = () => {
  const [activeTab, setActiveTab] = useState("review");
  const [formData, setFormData] = useState({
    name: "",
    rating: 5,
    comment: "",
  });
  const [enquiryData, setEnquiryData] = useState({
    name: "",
    interest: "Bridal Gold Collection",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRatingClick = (rating) => {
    setFormData((prev) => ({ ...prev, rating }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.comment.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setSubmitting(true);

    // Save review to localStorage
    const newReview = {
      id: `user-${Date.now()}`,
      name: formData.name.trim(),
      rating: formData.rating,
      comment: formData.comment.trim(),
      createdAt: new Date().toISOString(),
      approved: true,
    };

    const existingReviews = JSON.parse(localStorage.getItem("userReviews") || "[]");
    existingReviews.unshift(newReview);
    localStorage.setItem("userReviews", JSON.stringify(existingReviews));

    toast.success("Thank you for your review! Please Visit Again");
    setFormData({ name: "", rating: 5, comment: "" });
    setSubmitting(false);
  };

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    if (!enquiryData.name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    const text = `Hi Sheeshmahal Jewellers! My name is ${enquiryData.name.trim()}. I would like to book a showroom visit / enquire about: ${enquiryData.interest}.${
      enquiryData.notes.trim() ? ` Notes: ${enquiryData.notes.trim()}` : ""
    }`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    toast.success("Opening WhatsApp with your enquiry details");
  };

  return (
    <div className="bg-stone-50 min-h-screen" data-testid="contact-page">
      <Seo
        title="Contact Sheeshmahal Jewellers in Varanasi"
        description="Call or visit Sheeshmahal Jewellers near Rani Sati Mandir in Varanasi for gold jewellery, diamond jewellery, and custom designs."
        keywords={[
          "contact Sheeshmahal Jewellers",
          "jewellery near Rani Sati Mandir",
          "gold jewellery Varanasi",
          "diamond jewellery Varanasi",
        ]}
      />
      {/* Hero */}
      <section
        className="relative min-h-[45vh] sm:min-h-[54vh] max-h-[620px] flex items-center overflow-hidden"
        aria-labelledby="contact-hero-title"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=1175&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Elegant jewellery showroom in Varanasi near Rani Sati Mandir"
            className="w-full h-full object-cover object-[center_30%]"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-900/65 to-stone-950/80" />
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
              Get in Touch
            </span>

            <h1
              id="contact-hero-title"
              className="font-serif text-4xl md:text-5xl text-white font-semibold mb-4"
            >
              Visit Our Showroom in <span className="text-amber-400">Varanasi</span>
            </h1>

            <p className="text-stone-200 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Connect with Sheeshmahal Jewellers for enquiries, custom designs, or visit us to explore our exclusive gold and diamond jewellery collection.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Interactive Forms */}
      <section className="py-14 sm:py-16 md:py-24 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="uppercase tracking-[0.28em] text-xs text-amber-600 font-semibold mb-3 block">
                Contact Information
              </span>
              <h2 className="font-serif text-3xl text-stone-900 font-semibold mb-8">
                Visit Our Showroom
              </h2>

              <div className="space-y-4">
                {/* Location */}
                <div className="flex gap-4 rounded-2xl bg-white border border-stone-200/80 p-5 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-stone-900 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-stone-900 mb-1">Location</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">
                      Sheeshmahal Chauraha,
                      <br />
                      Nati Imli, Near Rani Sati Mandir,
                      <br />
                      Varanasi, Uttar Pradesh 221001
                    </p>
                    <a
                      href="https://www.google.com/maps/place/Sheeshmahal+Jewellers"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-700 text-sm font-medium mt-2 underline underline-offset-4"
                      data-testid="contact-maps-link"
                    >
                      View on Google Maps
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4 rounded-2xl bg-white border border-stone-200/80 p-5 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-stone-900 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-stone-900 mb-1">Phone</h3>
                    <a
                      href="tel:+919839555066"
                      className="text-stone-700 hover:text-amber-600 font-medium text-sm transition-colors"
                    >
                      +91 98395 55066
                    </a>
                    <p className="text-xs text-stone-500 mt-1">
                      Tap to call our showroom desk directly
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4 rounded-2xl bg-white border border-stone-200/80 p-5 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-stone-900 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-stone-900 mb-1">
                      Opening Hours
                    </h3>
                    <div className="text-stone-600 text-sm space-y-1">
                      <p>Weekdays (Mon–Sat): 10:00 AM - 9:00 PM</p>
                      <p>Sunday: 10:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button
                  asChild
                  className="rounded-full bg-stone-900 text-stone-50 hover:bg-amber-600 px-8 py-6 uppercase tracking-widest text-xs font-bold transition-all duration-300"
                  data-testid="contact-call-btn"
                >
                  <a href="tel:+919839555066">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="group rounded-full border-stone-300 bg-white text-stone-900 hover:bg-amber-600 hover:text-white hover:border-amber-600 px-8 py-6 uppercase tracking-widest text-xs font-bold transition-all duration-300"
                >
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4 mr-2 text-amber-600 group-hover:text-white transition-colors" />
                    WhatsApp Us
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Tabbed Card: Review Form & Visit Enquiry */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl bg-white border border-stone-200/80 p-6 sm:p-8 shadow-sm"
            >
              {/* Tabs */}
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2 p-1.5 rounded-full bg-stone-100 mb-8">
                <button
                  type="button"
                  onClick={() => setActiveTab("review")}
                  className={`rounded-full py-2.5 px-2 sm:px-4 text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest font-semibold transition-all ${
                    activeTab === "review"
                      ? "bg-stone-900 text-amber-400 shadow-sm"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  Leave a Review
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("enquiry")}
                  className={`rounded-full py-2.5 px-2 sm:px-4 text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest font-semibold transition-all ${
                    activeTab === "enquiry"
                      ? "bg-stone-900 text-amber-400 shadow-sm"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  Book Visit
                </button>
              </div>

              {activeTab === "review" ? (
                <div>
                  <span className="uppercase tracking-[0.25em] text-xs text-amber-600 font-semibold mb-2 block">
                    Share Your Experience
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 font-semibold mb-6">
                    Leave a Review
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <Label
                        htmlFor="name"
                        className="text-stone-900 font-medium mb-2 block"
                      >
                        Your Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="rounded-xl border-stone-200 focus:border-amber-600 focus-visible:ring-amber-600 bg-stone-50/50 h-11"
                        data-testid="review-name-input"
                      />
                    </div>

                    <div>
                      <Label className="text-stone-900 font-medium mb-2 block">
                        Rating
                      </Label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => handleRatingClick(star)}
                            className="p-1 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 transition-transform hover:scale-110"
                            data-testid={`rating-star-${star}`}
                            aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                          >
                            <Star
                              className={`w-8 h-8 transition-colors ${
                                star <= formData.rating
                                  ? "fill-amber-500 text-amber-500"
                                  : "fill-stone-200 text-stone-200"
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor="comment"
                        className="text-stone-900 font-medium mb-2 block"
                      >
                        Your Review
                      </Label>
                      <Textarea
                        id="comment"
                        name="comment"
                        value={formData.comment}
                        onChange={handleChange}
                        placeholder="Share your experience with us..."
                        rows={5}
                        className="rounded-xl border-stone-200 focus:border-amber-600 focus-visible:ring-amber-600 bg-stone-50/50 resize-none"
                        data-testid="review-comment-input"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="rounded-full bg-stone-900 text-stone-50 hover:bg-amber-600 px-8 py-6 uppercase tracking-widest text-xs font-bold w-full transition-all duration-300"
                      data-testid="review-submit-btn"
                    >
                      {submitting ? (
                        "Submitting..."
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Submit Review
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              ) : (
                <div>
                  <span className="uppercase tracking-[0.25em] text-xs text-amber-600 font-semibold mb-2 block">
                    Personal Assistance
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 font-semibold mb-6">
                    Book a Showroom Visit
                  </h2>

                  <form onSubmit={handleEnquirySubmit} className="space-y-5">
                    <div>
                      <Label
                        htmlFor="enquiry-name"
                        className="text-stone-900 font-medium mb-2 block"
                      >
                        Your Name
                      </Label>
                      <Input
                        id="enquiry-name"
                        value={enquiryData.name}
                        onChange={(e) =>
                          setEnquiryData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Enter your name"
                        className="rounded-xl border-stone-200 focus:border-amber-600 focus-visible:ring-amber-600 bg-stone-50/50 h-11"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="enquiry-interest"
                        className="text-stone-900 font-medium mb-2 block"
                      >
                        Collection / Interest
                      </Label>
                      <select
                        id="enquiry-interest"
                        value={enquiryData.interest}
                        onChange={(e) =>
                          setEnquiryData((prev) => ({ ...prev, interest: e.target.value }))
                        }
                        className="w-full h-11 rounded-xl border border-stone-200 bg-stone-50/50 px-3 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
                      >
                        <option>Bridal Gold Collection</option>
                        <option>Diamond Jewellery &amp; Solitaires</option>
                        <option>Silver Jewellery &amp; Gifts</option>
                        <option>Platinum Collection</option>
                        <option>Custom Design / Old Gold Exchange</option>
                      </select>
                    </div>

                    <div>
                      <Label
                        htmlFor="enquiry-notes"
                        className="text-stone-900 font-medium mb-2 block"
                      >
                        Preferred Date or Custom Notes (Optional)
                      </Label>
                      <Textarea
                        id="enquiry-notes"
                        value={enquiryData.notes}
                        onChange={(e) =>
                          setEnquiryData((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        placeholder="E.g. Visiting this Saturday at 4 PM for bridal necklace designs..."
                        rows={4}
                        className="rounded-xl border-stone-200 focus:border-amber-600 focus-visible:ring-amber-600 bg-stone-50/50 resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="rounded-full bg-amber-600 text-white hover:bg-stone-900 px-8 py-6 uppercase tracking-widest text-xs font-bold w-full transition-all duration-300"
                    >
                      <CalendarCheck className="w-4 h-4 mr-2" />
                      Send Enquiry on WhatsApp
                    </Button>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
