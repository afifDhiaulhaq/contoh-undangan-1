'use client';

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 z-10" />
            <div
            className="w-full h-full bg-cover bg-center animate-[pulse_10s_ease-in-out_infinite]"
            style={{
                backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD4zStIzWxZYLFSFsmgl17dTq1ayUbAtPj_xuMxzIPYDi6s0g6cSuR-w1FOozTa_IC1prRqXnx7g9Te76V9hkCmXwVZuYlP4bWbvXuCgwKL4xlKUhQuwGcP5cUYCqGv69GtAYs47VZWYBR9SAwBqdG64DsWnuF40S_Vi4-Z-qFwU1T84zTYPHMht-tdysVM9jacQjHop8F-qPJfh-2mYnOmByoGUtX3X317yzj4BhWya9c5F_LN4u-WX_a-_mGaOMXOlDenARa8oA')",
            }}
            />
        </div>

        {/* Decorative Frames */}
        <div className="absolute inset-4 md:inset-8 border border-primary/40 z-10 pointer-events-none rounded-[2rem] hidden md:block" />
        <div className="absolute inset-6 md:inset-10 border border-white/20 z-10 pointer-events-none rounded-[1.5rem] hidden md:block" />

        {/* Batik Corners */}
        {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(
            (pos) => (
            <div
                key={pos}
                className={`absolute ${
                pos.includes('top') ? 'top-0' : 'bottom-0'
                } ${pos.includes('left') ? 'left-0' : 'right-0'}
                w-40 h-40 md:w-80 md:h-80 bg-batik-pattern opacity-30 z-10 pointer-events-none`}
                style={{
                maskImage: `radial-gradient(circle at ${pos.replace('-', ' ')}, black 0%, transparent 70%)`,
                WebkitMaskImage: `radial-gradient(circle at ${pos.replace('-', ' ')}, black 0%, transparent 70%)`,
                }}
            />
            )
        )}

        {/* Ornamental SVG (Corners) */}
        {[
            '',
            'scale-x-[-1]',
            'scale-y-[-1]',
            'rotate-180',
        ].map((transform, i) => (
            <div
            key={i}
            className={`absolute ${
                i < 2 ? 'top-0' : 'bottom-0'
            } ${i % 2 === 0 ? 'left-0' : 'right-0'}
            z-10 pointer-events-none text-primary/80 opacity-90 p-2 md:p-6 ${transform}`}
            >
            <svg
                className="w-24 h-24 md:w-40 md:h-40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 100 100"
            >
                <path d="M5,5 L5,35 Q5,55 25,55 L45,55" />
                <path d="M5,5 L45,5 Q65,5 65,25 L65,45" />
                <path
                d="M10,10 Q35,10 45,25 Q55,40 25,40 Q10,30 10,10"
                fill="currentColor"
                opacity="0.4"
                stroke="none"
                />
                <circle cx="5" cy="5" r="3" fill="currentColor" />
                <circle cx="65" cy="45" r="2" fill="currentColor" />
                <circle cx="45" cy="55" r="2" fill="currentColor" />
            </svg>
            </div>
        ))}

        {/* Content */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center gap-6 fade-in-up">
            <div className="text-primary animate-pulse">
            <span className="material-symbols-outlined text-4xl md:text-5xl opacity-80">
                spa
            </span>
            </div>

            <p className="text-white/90 text-sm md:text-base tracking-[0.2em] uppercase">
            The Wedding Celebration of
            </p>

            <h1 className="text-white font-serif text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight drop-shadow-md">
            Arjuna <span className="text-primary italic font-light">&amp;</span>{' '}
            Bunga
            </h1>

            <div className="flex items-center gap-4 text-white/90 tracking-widest text-sm md:text-lg mt-4">
            <span>DECEMBER</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>12</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>2024</span>
            </div>

            {/* Countdown (Static) */}
            <div className="grid grid-cols-4 gap-3 md:gap-6 mt-10">
            {[
                { value: '30', label: 'Days' },
                { value: '12', label: 'Hours' },
                { value: '45', label: 'Mins' },
                { value: '20', label: 'Secs' },
            ].map((item) => (
                <div
                key={item.label}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 md:p-4 flex flex-col items-center min-w-[70px] md:min-w-[90px]"
                >
                <span className="text-primary text-2xl md:text-3xl font-serif font-bold">
                    {item.value}
                </span>
                <span className="text-white text-xs uppercase tracking-wider mt-1">
                    {item.label}
                </span>
                </div>
            ))}
            </div>

            <a
            href="#event"
            className="mt-8 inline-flex items-center justify-center px-8 py-3 bg-primary text-white font-bold rounded-full hover:bg-white hover:text-primary transition-all duration-300 shadow-lg shadow-primary/20"
            >
            Save the Date
            </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce text-white/70">
            <span className="material-symbols-outlined text-3xl">
            keyboard_arrow_down
            </span>
        </div>
        </section>
    );
}
