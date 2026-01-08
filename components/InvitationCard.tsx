"use client";

import { useSearchParams } from "next/navigation";

export default function InvitationCard() {
    const searchParams = useSearchParams();
    const guestName = searchParams.get("guest") || "Guest";
    return (
        <section className="py-16 px-4 bg-batik-pattern bg-fixed">
        <div className="max-w-xl mx-auto">
            <div className="bg-white rounded-xl shadow-xl p-8 md:p-12 text-center border border-warm-beige relative overflow-hidden">

            {/* Decorative SVG Top Left */}
            <div className="absolute top-0 left-0 w-24 h-24 opacity-20 pointer-events-none">
                <svg className="text-primary" fill="none" viewBox="0 0 100 100">
                <path d="M0 0C50 0 100 50 100 100V0H0Z" fill="currentColor"></path>
                </svg>
            </div>

            {/* Decorative SVG Bottom Right */}
            <div className="absolute bottom-0 right-0 w-24 h-24 opacity-20 pointer-events-none rotate-180">
                <svg className="text-primary" fill="none" viewBox="0 0 100 100">
                <path d="M0 0C50 0 100 50 100 100V0H0Z" fill="currentColor"></path>
                </svg>
            </div>

            {/* Invitation Content */}
            <p className="text-text-body mb-4 font-medium uppercase tracking-widest text-xs">
                Dear Honored Guest,
            </p>
            <h3 className="font-serif text-3xl text-charcoal mb-6">
                Mr. / Mrs. / Ms. <br />
                <span className="text-primary italic">{guestName}</span>
            </h3>
            <p className="text-text-body leading-relaxed mb-6">
                With great joy and gratitude, we cordially invite you to celebrate our wedding day. Your presence would be our greatest honor as we embark on this beautiful journey together.
            </p>

            <div className="w-16 h-0.5 bg-primary mx-auto opacity-50"></div>
            </div>
        </div>
        </section>
    );
}
