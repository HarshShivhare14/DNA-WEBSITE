import Link from "next/link";
import { ArrowRight, Compass, ShieldAlert } from "lucide-react";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";

export default function NotFoundPage() {
  return (
    <main className="relative min-h-[82vh] flex items-center justify-center overflow-hidden bg-white px-5 pt-32 pb-24">
      <HeroVideoBackground
        overlayClassName="absolute inset-0 bg-white/30 pointer-events-none"
        bottomFadeClassName="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/85 to-transparent pointer-events-none"
      />

      <div className="relative z-10 max-w-2xl w-full rounded-[2.5rem] border border-[#DCE6F5] bg-white/90 p-8 sm:p-12 text-center shadow-[0_24px_70px_rgba(11,29,58,0.08)] backdrop-blur-md">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBDDF5] bg-[#EEF5FC] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-6">
          <ShieldAlert className="h-3.5 w-3.5" />
          <span>404 · Page Not Found</span>
        </div>

        <h1 className="font-editorial-serif text-4xl sm:text-5xl text-[#0B1D3A] tracking-tight mb-4">
          Requested Investigation Route Unavailable
        </h1>

        <p className="text-base text-slate-600 leading-relaxed max-w-lg mx-auto mb-8">
          The page you attempted to access does not exist or may have moved. Navigate back to our homepage or browse our nine claim investigation services.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B1D3A] px-6 py-3 text-sm font-medium text-white shadow-md hover:bg-[#14305F] transition-all"
          >
            <span>Return to Homepage</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DCE6F5] bg-[#F4F8FD] px-6 py-3 text-sm font-medium text-[#0B1D3A] hover:bg-[#EEF5FC] transition-all"
          >
            <Compass className="h-4 w-4 text-[#2563EB]" />
            <span>Explore All Services</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
