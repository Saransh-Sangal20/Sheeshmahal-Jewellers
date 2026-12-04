import { MessageCircle, Phone, ShieldCheck, Sparkles, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import LiningNumbers from "@/components/LiningNumbers";

const WHATSAPP_NUMBER = "919194055066";

const CATEGORY_ASSURANCES = {
  Gold: "BIS 916 Hallmarked Gold • 100% Buyback Guarantee",
  Diamond: "Certified Natural Diamonds • Precision Craftsmanship",
  Silver: "Pure Hallmark Silver • Handcrafted Detailing",
  Platinum: "Certified 950 Platinum • Timeless Finish",
};

export const JewelleryModal = ({ item, open, onOpenChange }) => {
  if (!item) return null;

  const whatsappText = `Hi! I'm interested in "${item.name}" (${item.category}) from your collection. Could you share availability and details?`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;
  const assurance =
    CATEGORY_ASSURANCES[item.category] || "Crafted with Certified Purity & Heritage Care";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-3xl p-0 overflow-y-auto max-h-[90dvh] bg-white border-stone-200 rounded-2xl"
        data-testid="jewellery-quick-view-modal"
      >
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-[4/3] sm:aspect-square md:aspect-auto md:min-h-[420px] bg-stone-100 overflow-hidden">
            <img
              src={item.imageUrl}
              alt={`${item.name} jewellery from Sheeshmahal Jewellers in Varanasi`}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 rounded-full bg-stone-900/85 backdrop-blur-sm text-amber-400 px-3.5 py-1 text-xs uppercase tracking-widest font-semibold">
              {item.category}
            </span>
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 flex flex-col justify-between gap-6">
            <div>
              <DialogHeader className="space-y-3">
                <div className="flex items-center gap-2 text-amber-600 text-xs uppercase tracking-[0.2em] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Sheeshmahal Collection</span>
                </div>
                <DialogTitle className="font-serif text-2xl md:text-3xl text-stone-900">
                  <LiningNumbers text={item.name} />
                </DialogTitle>
                <DialogDescription className="text-stone-600 text-sm md:text-base leading-relaxed">
                  {item.description}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-6 space-y-3 rounded-xl bg-stone-50 border border-stone-200/70 p-4">
                <div className="flex items-start gap-2.5 text-xs text-stone-700">
                  <ShieldCheck className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>{assurance}</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-stone-700">
                  <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>
                    Available for viewing &amp; custom sizing at our showroom near Rani Sati Mandir, Varanasi.
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-stone-100">
              <Button
                asChild
                className="w-full rounded-full bg-stone-900 text-stone-50 hover:bg-amber-600 hover:text-white py-6 uppercase tracking-widest text-xs font-semibold transition-all duration-300"
                data-testid="modal-whatsapp-btn"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Enquire on WhatsApp
                </a>
              </Button>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Button
                  asChild
                  variant="outline"
                  className="group rounded-full border-stone-300 bg-white text-stone-900 hover:bg-amber-600 hover:text-white hover:border-amber-600 py-5 text-xs uppercase tracking-wider font-semibold transition-all duration-300"
                >
                  <a href="tel:+919839555066">
                    <Phone className="w-3.5 h-3.5 mr-1.5 text-amber-600 group-hover:text-white transition-colors" />
                    Call Showroom
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="group rounded-full border-stone-300 bg-white text-stone-900 hover:bg-amber-600 hover:text-white hover:border-amber-600 py-5 text-xs uppercase tracking-wider font-semibold transition-all duration-300"
                >
                  <Link to="/location" onClick={() => onOpenChange(false)}>
                    <MapPin className="w-3.5 h-3.5 mr-1.5 text-amber-600 group-hover:text-white transition-colors" />
                    Directions
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default JewelleryModal;
