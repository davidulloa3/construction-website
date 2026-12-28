import { Phone, FileText } from "lucide-react";
import Link from "next/link";

export default function StickyMobileBar() {
  return (
    <div
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 h-14 flex"
      style={{ borderTop: "1px solid #887761", backgroundColor: "#0f0f0f" }}
      role="navigation"
      aria-label="Mobile quick actions"
    >
      {/* Call */}
      <a
        href="tel:+17144871860"
        className="flex-1 flex items-center justify-center gap-2 text-[#f5f5f5] active:bg-[#1a1a1a] transition-colors border-r border-[#2a2a2a]"
        aria-label="Call Ulloa Construction at (714) 487-1860"
      >
        <Phone size={17} strokeWidth={1.6} aria-hidden />
        <span className="font-medium text-sm">(714) 487-1860</span>
      </a>

      {/* Free Estimate */}
      <Link
        href="/contact#request"
        className="flex-1 flex items-center justify-center gap-2 bg-[#1565c0] hover:bg-[#1e88e5] text-white font-medium text-sm transition-colors"
        prefetch={false}
      >
        <FileText size={17} strokeWidth={1.6} aria-hidden />
        Free Estimate
      </Link>
    </div>
  );
}
