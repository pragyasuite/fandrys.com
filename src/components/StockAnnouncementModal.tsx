"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { 
  X, 
  Phone, 
  MessageCircle, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Truck, 
  BadgeAlert
} from "lucide-react";

const emptySubscribe = () => () => {};

export default function StockAnnouncementModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const hasMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Check if dismissed in this session
    const isDismissed = sessionStorage.getItem("fandrys_stock_popup_closed");

    if (!isDismissed) {
      const timer = setTimeout(() => {
        if (dialogRef.current && !dialogRef.current.open) {
          dialogRef.current.showModal();
          setIsOpen(true);
        }
      }, 700);

      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Sync state on native close or Esc key cancel
    const handleClose = () => {
      setIsOpen(false);
      try {
        sessionStorage.setItem("fandrys_stock_popup_closed", "true");
      } catch {}
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", handleClose);

    // Fallback for browsers lacking native closedby="any" support
    let cleanupClick: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const handleClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isInside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;

        if (!isInside) {
          dialog.close();
        }
      };
      dialog.addEventListener("click", handleClick);
      cleanupClick = () => dialog.removeEventListener("click", handleClick);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", handleClose);
      if (cleanupClick) cleanupClick();
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.close();
    }
    setIsOpen(false);
    try {
      sessionStorage.setItem("fandrys_stock_popup_closed", "true");
    } catch {}
  };

  const handleOpen = () => {
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
      setIsOpen(true);
    }
  };

  return (
    <>
      {/* 1. NATIVE ACCESSIBLE MODAL DIALOG */}
      <dialog
        ref={dialogRef}
        id="stock-announcement-dialog"
        {...({ closedby: "any" })}
        aria-labelledby="stock-dialog-title"
        className="m-auto p-0 rounded-3xl bg-warm-white border border-[#C5A880]/30 shadow-2xl max-w-4xl w-[calc(100%-2rem)] max-h-[92vh] text-foreground backdrop:bg-black/75 backdrop:backdrop-blur-sm open:flex open:flex-col overflow-hidden outline-none"
      >
        {/* Decorative Top Accent Bar */}
        <div className="bg-gradient-to-r from-forest via-[#E53935] to-forest h-2.5 w-full shrink-0" />

        {/* Modal Header */}
        <div className="bg-[#121212] text-warm-white px-6 py-6 md:px-8 md:py-7 relative border-b border-white/10 shrink-0">
          {/* Subtle Ambient Background Light */}
          <div className="absolute top-0 right-1/4 w-72 h-32 bg-forest/20 rounded-full blur-3xl pointer-events-none" />

          {/* Close Button */}
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-5 right-5 p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            aria-label="Close live stock announcement"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="max-w-2xl pr-8 space-y-2">
            {/* Live Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/20 border border-forest/40 text-[11px] font-body font-bold uppercase tracking-wider text-white">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Live Commercial Inventory Notice</span>
              <span className="text-white/40">•</span>
              <span className="text-[#C5A880]">Immediate Dispatch Ready</span>
            </div>

            <h2
              id="stock-dialog-title"
              className="font-display font-extrabold text-2xl md:text-3xl lg:text-3xl text-warm-white tracking-tight"
            >
              Certified Large White Yorkshire Stock for Immediate Sale
            </h2>

            <p className="font-body text-xs md:text-sm text-warm-white/80 leading-relaxed">
              Fandrys India Private Limited has officially opened immediate market allocations for two premium, vet-inspected commercial batches raised at our Parali (Beed) breeding facility.
            </p>
          </div>
        </div>

        {/* Modal Body / Scrollable Content Area */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-grow bg-warm-white font-body">
          {/* Two-Column Batch Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* CARD 1: 118 Ready-to-Market Pigs */}
            <div className="rounded-2xl border-2 border-forest/20 hover:border-forest/40 bg-white p-6 shadow-sm flex flex-col justify-between transition-all relative overflow-hidden group">
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-forest/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-4">
                {/* Header Badge & Category */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-forest/10 text-forest text-[11px] font-bold uppercase tracking-wider">
                    <BadgeAlert className="h-3.5 w-3.5" />
                    Market Ready Stock
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Direct Farm Gate
                  </span>
                </div>

                {/* Big Inventory Metric */}
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-black text-5xl md:text-6xl text-forest tracking-tight">
                      118
                    </span>
                    <span className="font-display font-bold text-lg md:text-xl text-foreground/80">
                      Heads Ready to Sale
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-foreground mt-1">
                    Fully Grown Adult Market Pigs
                  </h3>
                  <p className="text-xs text-foreground/70 leading-relaxed mt-1">
                    Prime finishing Yorkshire pigs ready for wholesale butcheries, institutional meat suppliers, and domestic meat processing.
                  </p>
                </div>

                {/* Key Specifications */}
                <div className="bg-beige/40 rounded-xl p-3.5 space-y-2 border border-accent/15 text-xs">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground">Breed:</strong> Pure Large White Yorkshire
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground">Feed Regime:</strong> 100% Quality Dry Feed (Zero Swill)
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground">Health & Biosecurity:</strong> Vet Certified & APEDA Standard
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground">Logistics:</strong> Immediate weigh-in & loading assistance
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions for Card 1 */}
              <div className="pt-5 space-y-2.5">
                <Link
                  href="/enquiry"
                  onClick={handleClose}
                  className="w-full inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-light text-warm-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg"
                >
                  Book 118 Market Pigs Batch
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href="https://wa.me/919028644499?text=Hello%20Fandrys,%20I%20am%20interested%20in%20purchasing%20from%20the%20118%20market-ready%20adult%20pigs%20batch."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 py-2.5 rounded-xl font-semibold text-xs tracking-wide transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                  Quick WhatsApp for 118 Heads
                </a>
              </div>
            </div>

            {/* CARD 2: 280 Piglets Ready to Sale */}
            <div className="rounded-2xl border-2 border-[#C5A880]/30 hover:border-[#C5A880]/60 bg-white p-6 shadow-sm flex flex-col justify-between transition-all relative overflow-hidden group">
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A880]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-4">
                {/* Header Badge & Category */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#C5A880]/15 text-[#8C6D37] text-[11px] font-bold uppercase tracking-wider">
                    <Sparkles className="h-3.5 w-3.5" />
                    High-Pedigree Weaners
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Active Farm Batch
                  </span>
                </div>

                {/* Big Inventory Metric */}
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-black text-5xl md:text-6xl text-[#9A7B4F] tracking-tight">
                      280
                    </span>
                    <span className="font-display font-bold text-lg md:text-xl text-foreground/80">
                      Piglets Ready to Sale
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-foreground mt-1">
                    Commercial Yorkshire Piglets
                  </h3>
                  <p className="text-xs text-foreground/70 leading-relaxed mt-1">
                    High-vigor breeding weaners and fattening stock with superior genetic feed conversion and rapid daily weight gain.
                  </p>
                </div>

                {/* Key Specifications */}
                <div className="bg-beige/40 rounded-xl p-3.5 space-y-2 border border-accent/15 text-xs">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#9A7B4F] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground">Genetics:</strong> Yorkshire purebred parent bloodlines
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#9A7B4F] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground">Weaning Stage:</strong> Transitioned to dry starter creep feed
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#9A7B4F] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground">Veterinary Care:</strong> Dewormed, vaccinated & health-tagged
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#9A7B4F] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground">Ideal For:</strong> New piggery startups, growers & breeders
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions for Card 2 */}
              <div className="pt-5 space-y-2.5">
                <Link
                  href="/enquiry"
                  onClick={handleClose}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#121212] hover:bg-forest text-warm-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg"
                >
                  Book 280 Piglets Batch
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href="https://wa.me/919028644499?text=Hello%20Fandrys,%20I%20am%20interested%20in%20purchasing%20from%20the%20280%20Yorkshire%20piglets%20batch."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 py-2.5 rounded-xl font-semibold text-xs tracking-wide transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                  Quick WhatsApp for 280 Piglets
                </a>
              </div>
            </div>

          </div>

          {/* Farm Dispatch Assurance Banner */}
          <div className="bg-gradient-to-r from-forest/5 via-beige/50 to-forest/5 rounded-2xl p-4 md:p-5 border border-accent/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3 text-left">
              <div className="bg-forest text-warm-white p-2.5 rounded-xl shrink-0">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <span className="font-bold text-forest block">
                  Farm Gate Dispatch & Interstate Transit Assistance
                </span>
                <span className="text-foreground/70">
                  Location: Gangakhed Road, Parali, Beed (MH). Transit clearances, veterinary health passes, and sanitized vehicle dispatch supported.
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="tel:+919028644499"
                className="inline-flex items-center gap-1.5 bg-forest text-warm-white hover:bg-forest-light px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
              >
                <Phone className="h-3.5 w-3.5" />
                Call +91 90286 44499
              </a>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#121212]/5 border-t border-accent/15 px-6 py-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-[11px] text-foreground/60 font-body">
            <ShieldCheck className="h-4 w-4 text-forest shrink-0" />
            <span>Fandrys India Private Limited &bull; APEDA Compliant &bull; Official Registry</span>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="text-xs font-semibold text-foreground/70 hover:text-forest transition-colors py-1 px-3 rounded-lg hover:bg-black/5 cursor-pointer"
          >
            Dismiss & Continue Browsing
          </button>
        </div>
      </dialog>

      {/* 2. PERSISTENT FLOATING TRIGGER PILL (Visible when dialog is dismissed) */}
      {!isOpen && hasMounted && (
        <button
          type="button"
          onClick={handleOpen}
          className="fixed bottom-6 right-6 z-40 group flex items-center gap-3 bg-[#121212] hover:bg-forest text-warm-white px-4 py-3 rounded-full shadow-2xl border border-[#C5A880]/50 transition-all duration-300 hover:scale-105 cursor-pointer"
          aria-label="View live stock availability: 118 market pigs and 280 piglets ready"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <div className="text-left font-body">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#C5A880] leading-none">
              Stock Alert
            </p>
            <p className="text-xs font-bold text-white mt-0.5">
              118 Market Pigs &bull; 280 Piglets Ready
            </p>
          </div>
        </button>
      )}
    </>
  );
}
