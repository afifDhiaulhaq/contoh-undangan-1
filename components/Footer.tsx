export default function Footer() {
    return (
        <footer className="bg-charcoal text-ivory py-10 text-center relative overflow-hidden">
        {/* Background dots */}
        <div
            className="absolute inset-0 opacity-10"
            style={{
            backgroundImage: 'radial-gradient(#C9A961 1px, transparent 1px)',
            backgroundSize: '20px 20px',
            }}
        />

        {/* Content */}
        <div className="relative z-10 px-4">
            <h2 className="font-serif text-3xl mb-4">Arjuna &amp; Bunga</h2>
            <p className="text-sm opacity-60 mb-6">
            Thank you for being part of our special day.
            </p>

            <div className="w-12 h-px bg-primary mx-auto mb-6" />

            <p className="text-xs opacity-40">
            © 2024 Wedding Invitation. Designed with Love.
            </p>
        </div>
        </footer>
    );
}
