import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./portfolio.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="design folio">
      {children}
      <div className="folio-consult">
        <Link className="solid" href="/contact#request">
          Schedule a consultation{" "}
          <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
