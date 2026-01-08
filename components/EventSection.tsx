export default function EventSection() {
    return (
        <section className="py-20 bg-batik-pattern bg-fixed" id="event">
        <div className="max-w-5xl mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-2">
                {/* Info */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4">
                    The Venue
                </span>
                <h2 className="font-serif text-4xl text-charcoal mb-8">
                    Wedding Event
                </h2>

                {/* Akad Nikah */}
                <div className="mb-8 border-l-4 border-primary pl-6 py-1">
                    <h3 className="font-serif text-2xl text-charcoal mb-1">
                    Akad Nikah
                    </h3>
                    <div className="flex items-center gap-2 text-primary font-medium mb-2">
                    <span className="material-symbols-outlined text-lg">schedule</span>
                    <span>08:00 AM - 10:00 AM</span>
                    </div>
                    <p className="text-text-body text-sm">
                    An intimate ceremony with family and close friends.
                    </p>
                </div>

                {/* Wedding Reception */}
                <div className="mb-8 border-l-4 border-sage pl-6 py-1">
                    <h3 className="font-serif text-2xl text-charcoal mb-1">
                    Wedding Reception
                    </h3>
                    <div className="flex items-center gap-2 text-primary font-medium mb-2">
                    <span className="material-symbols-outlined text-lg">schedule</span>
                    <span>11:00 AM - 02:00 PM</span>
                    </div>
                    <p className="text-text-body text-sm">
                    Lunch and celebration with all our beloved guests.
                    </p>
                </div>

                {/* Venue Info */}
                <div className="mt-4">
                    <h4 className="font-bold text-charcoal mb-2">
                    Grand Ballroom Hotel Indonesia
                    </h4>
                    <p className="text-text-body text-sm mb-6">
                    Jl. M.H. Thamrin No.1, Menteng, Jakarta Pusat
                    </p>
                    <a
                    className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-white transition-colors rounded-lg font-bold text-sm"
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    >
                    <span className="material-symbols-outlined text-lg">map</span>
                    View on Google Maps
                    </a>
                </div>
                </div>

                {/* Map */}
                <div className="relative h-64 md:h-auto bg-gray-200 overflow-hidden">
                <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvllIMWKMNq_lEKp03sHtRNZf_1Rho5TfhBMI_fIMWWQyQR1rVqHVmuf7u4oSapk_gKRhdWM6ZSgq8gcue-leNbBaw6FeuN8ffoev6sOLSxFTyuZAAqF1Q0oIv2_AfDfIL54rZ2X42v3SvBM95IOadN2CFwKOsGFSClkBuT1Mkzi6b-xWpm7GM6b_MZlQze-oIvN69gqIrMZ-uqKPHHxiZECxGYbF5FGuNq4v2sfs1s7MbhMl__tHZJz0iR_zISUwSqMJ588hGoA"
                    alt="Map location of Jakarta City Center"
                    className="w-full h-full object-cover grayscale opacity-90"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                    <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-lg animate-bounce">
                    <span className="material-symbols-outlined text-2xl">
                        location_on
                    </span>
                    </div>
                </div>
                </div>

            </div>
            </div>
        </div>
        </section>
    );
}
