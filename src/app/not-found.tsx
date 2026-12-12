import Link from "next/link";
import { AuraLogo } from "@/components/AuraLogo";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] bg-[#080808] flex flex-col items-center justify-center text-center p-6 space-y-5">
      <AuraLogo size="md" />
      <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF67] font-bold">
        ERROR 404 • DROP NOT FOUND
      </span>
      <h1 className="font-serif text-3xl font-bold text-[#F5F1E8] uppercase">
        PAGE LOST IN THE SHADOWS
      </h1>
      <p className="text-xs text-[#AAA39A] max-w-sm">
        The piece or page you&apos;re searching for might have been archived or moved to another drop.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-[#D4AF67] text-[#080808] font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-[#F5D78E] transition-colors"
      >
        Return to Home
      </Link>
    </div>
  );
}
