import Link from "next/link";
import { Playfair_Display } from "next/font/google";

// Configure the Playfair Display font to simulate the Didot look
const playfair = Playfair_Display({
    subsets: ["latin"],
    style: ["normal", "italic"],
    display: "swap",
});

export default function StartHerePage() {
    return (
        <div
            className={`bg-[#050505] text-[#F8F8F4] min-h-screen flex flex-col items-center justify-center p-6 sm:p-12 selection:bg-[#F8F8F4]/20 ${playfair.className}`}
        >
            {/* Main Content Container */}
            <main className="max-w-5xl w-full flex flex-col items-center text-center gap-16 animate-in fade-in duration-1000">

                {/* Header Section */}
                <header className="flex flex-col gap-6 max-w-3xl">
                    <h1 className="text-4xl md:text-6xl font-light drop-shadow-[0_0_20px_rgba(248,248,244,0.3)] tracking-tight leading-tight">
                        Take a deep breath.<br />
                        <span className="italic">You are exactly where you need to be.</span>
                    </h1>
                    <p className="text-[#F8F8F4]/70 text-lg md:text-xl font-light leading-relaxed px-4 font-sans">
                        Astrology is a tool for clarity, not fear. It is a map of the soul&apos;s unique journey through the cosmos.
                    </p>
                </header>

                {/* Action Cards Section */}
                {/* Uses flex-col on mobile, and flex-row on desktop (md) with a healthy gap */}
                <section className="flex flex-col md:flex-row gap-8 w-full">

                    {/* Card 1: Immediate Reading */}
                    <Link
                        href="/book"
                        className="flex-1 border border-[#F8F8F4]/10 hover:border-[#F8F8F4]/40 hover:shadow-[0_0_40px_rgba(248,248,244,0.05)] hover:-translate-y-1 transition-all duration-500 p-12 flex flex-col items-center justify-center gap-6 group bg-gradient-to-b from-transparent to-[#F8F8F4]/[0.02] rounded-sm"
                    >
                        <div className="w-12 h-[1px] bg-[#F8F8F4]/30 group-hover:w-20 transition-all duration-700"></div>
                        <div className="flex flex-col gap-3">
                            <h2 className="text-2xl md:text-3xl font-light tracking-wide uppercase">
                                I need immediate clarity
                            </h2>
                            <p className="text-[#F8F8F4]/50 font-light leading-relaxed text-sm md:text-base font-sans">
                                Book a 1-on-1 shamanic astrology reading to illuminate your current path.
                            </p>
                        </div>
                        {/* Decorative subtle icon/glyph */}
                        <div className="opacity-20 group-hover:opacity-50 transition-opacity duration-700 pt-4">
                            <svg fill="none" height="24" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24" width="24">
                                <circle cx="12" cy="12" r="10"></circle>
                                <path d="M12 2v4m0 12v4M2 12h4m12 0h4"></path>
                            </svg>
                        </div>
                    </Link>

                    {/* Card 2: Circle Membership */}
                    <Link
                        href="/subscribe"
                        className="flex-1 border border-[#F8F8F4]/10 hover:border-[#F8F8F4]/40 hover:shadow-[0_0_40px_rgba(248,248,244,0.05)] hover:-translate-y-1 transition-all duration-500 p-12 flex flex-col items-center justify-center gap-6 group bg-gradient-to-b from-transparent to-[#F8F8F4]/[0.02] rounded-sm"
                    >
                        <div className="w-12 h-[1px] bg-[#F8F8F4]/30 group-hover:w-20 transition-all duration-700"></div>
                        <div className="flex flex-col gap-3">
                            <h2 className="text-2xl md:text-3xl font-light tracking-wide uppercase">
                                I want to explore my path
                            </h2>
                            <p className="text-[#F8F8F4]/50 font-light leading-relaxed text-sm md:text-base font-sans">
                                Join the Shamanic Circle for monthly guidance and lunar cycle alignment.
                            </p>
                        </div>
                        {/* Decorative subtle icon/glyph */}
                        <div className="opacity-20 group-hover:opacity-50 transition-opacity duration-700 pt-4">
                            <svg fill="none" height="24" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24" width="24">
                                <path d="M12 3a9 9 0 1 0 9 9 9.75 9.75 0 0 0-.5-3 4.5 4.5 0 0 1-4.5-4.5 9.75 9.75 0 0 0-4-1.5z"></path>
                            </svg>
                        </div>
                    </Link>

                </section>

                {/* Footer */}
                <footer className="pt-12">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-[#F8F8F4]/30 font-sans">
                        Trust the Unfolding
                    </p>
                </footer>

            </main>
        </div>
    );
}