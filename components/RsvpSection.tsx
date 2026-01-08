export default function RsvpSection() {
    return (
        <section className="py-20 bg-white" id="rsvp">
        <div className="max-w-4xl mx-auto px-4">
            {/* Header */}
            <div className="text-center mb-12">
            <span className="text-primary text-sm font-bold tracking-widest uppercase mb-2 block">
                RSVP
            </span>
            <h2 className="font-serif text-4xl text-charcoal mb-4">
                Wishes &amp; Attendance
            </h2>
            <p className="text-text-body">
                Please confirm your attendance and leave a message.
            </p>
            </div>

            <div className="grid md:grid-cols-5 gap-10">
            {/* Form */}
            <div className="md:col-span-3 bg-ivory p-6 md:p-8 rounded-2xl shadow-sm">
                <form className="space-y-4">
                {/* Name */}
                <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                    Full Name
                    </label>
                    <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full rounded-lg border-warm-beige bg-white px-4 py-3 text-charcoal focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow"
                    />
                </div>

                {/* Attendance */}
                <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                    Attendance
                    </label>
                    <select className="w-full rounded-lg border-warm-beige bg-white px-4 py-3 text-charcoal focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow">
                    <option>Will Attend</option>
                    <option>Sorry, Can't Attend</option>
                    <option>Still Tentative</option>
                    </select>
                </div>

                {/* Number of Guests */}
                <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                    Number of Guests
                    </label>
                    <select className="w-full rounded-lg border-warm-beige bg-white px-4 py-3 text-charcoal focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow">
                    <option>1 Person</option>
                    <option>2 Persons</option>
                    </select>
                </div>

                {/* Wishes */}
                <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                    Wishes
                    </label>
                    <textarea
                    placeholder="Write something sweet..."
                    rows={4}
                    className="w-full rounded-lg border-warm-beige bg-white px-4 py-3 text-charcoal focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow"
                    ></textarea>
                </div>

                {/* Submit */}
                <button
                    type="button"
                    className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
                >
                    Send Confirmation
                </button>
                </form>
            </div>

            {/* Recent Wishes */}
            <div className="md:col-span-2 flex flex-col gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                <h3 className="font-serif text-xl text-charcoal sticky top-0 bg-white z-10 py-2 border-b border-warm-beige">
                Recent Wishes
                </h3>

                {/* Wish 1 */}
                <div className="bg-ivory p-4 rounded-xl border border-warm-beige/50">
                <div className="flex justify-between items-center mb-2">
                    <h4 className="font-bold text-charcoal text-sm">Dimas &amp; Sarah</h4>
                    <span className="text-xs text-text-body bg-white px-2 py-0.5 rounded-full border">
                    2 mins ago
                    </span>
                </div>
                <p className="text-text-body text-sm italic">
                    "Happy wedding Arjuna &amp; Bunga! Wishing you a lifetime of love and happiness. Can't wait to see you!"
                </p>
                </div>

                {/* Wish 2 */}
                <div className="bg-ivory p-4 rounded-xl border border-warm-beige/50">
                <div className="flex justify-between items-center mb-2">
                    <h4 className="font-bold text-charcoal text-sm">Uncle Budi</h4>
                    <span className="text-xs text-text-body bg-white px-2 py-0.5 rounded-full border">
                    1 hour ago
                    </span>
                </div>
                <p className="text-text-body text-sm italic">
                    "Semoga menjadi keluarga sakinah mawaddah warahmah. Aamiin."
                </p>
                </div>

                {/* Wish 3 */}
                <div className="bg-ivory p-4 rounded-xl border border-warm-beige/50">
                <div className="flex justify-between items-center mb-2">
                    <h4 className="font-bold text-charcoal text-sm">Rina H.</h4>
                    <span className="text-xs text-text-body bg-white px-2 py-0.5 rounded-full border">
                    3 hours ago
                    </span>
                </div>
                <p className="text-text-body text-sm italic">
                    "So happy for you both! The invitation looks beautiful."
                </p>
                </div>
            </div>
            </div>
        </div>
        </section>
    );
}
