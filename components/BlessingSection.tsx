export default function BlessingSection() {
    return (
        <section className="py-20 px-4 bg-white text-center">
        <div className="max-w-2xl mx-auto flex flex-col gap-8">
            {/* Icon */}
            <div className="mx-auto text-primary opacity-60">
            <span className="material-symbols-outlined text-4xl">
                local_florist
            </span>
            </div>

            {/* Quote */}
            <div className="space-y-6">
            <h2 className="font-serif text-2xl md:text-3xl text-charcoal italic leading-relaxed">
                “And of His signs is that He created for you from yourselves mates
                that you may find tranquility in them; and He placed between you
                affection and mercy. Indeed in that are signs for a people who give
                thought.”
            </h2>
            <p className="font-medium text-primary uppercase tracking-widest text-sm">
                — Ar-Rum 21 —
            </p>
            </div>

            {/* Prayer */}
            <p className="text-text-body leading-relaxed mt-4">
            Ya Allah, make this marriage a blessing for both of them, unite them in
            goodness, and grant them pious offspring who will bring happiness to
            their parents and benefit to mankind.
            </p>
        </div>
        </section>
    );
}
