export default function GiftSection() {
    return (
        <section className="py-20 bg-ivory" id="gift">
        <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">
            Wedding Gift
            </h2>
            <p className="text-text-body mb-10 max-w-lg mx-auto">
            Your blessing is the greatest gift of all. However, if you wish to
            honor us with a gift, a digital envelope is available.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
            {/* BCA */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-warm-beige flex flex-col items-center">
                <img
                alt="BCA Logo"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpzmhOQoQhcLI2wHKTezgkkL74REtjXYYfdyLiaUqhVU4IHB2JPv0ltcgSY5VEUSPa1tG9bP4BdT7Yh2uKJ9cLkdCy_JVvMW4iVqoGmz4FH9jtJutfKBRvwvpwxG4JguYPzq4cOe115FjrwY3xmZiaR91SN0nrZk8g4bMQhMqQIQOB40QGUhlX_jr-a84-iQXw-wj7gXSV1L_8e_wTbYBxn67qXH3x9PYe5nfPbmkpOW847NIkey81hvUbUEUMfAkFH6DmdJ5lCA"
                className="h-8 mb-4 object-contain"
                />
                <p className="text-text-body text-sm mb-1">Account Number</p>
                <p className="text-charcoal font-bold text-xl mb-1 tracking-widest">
                123 456 7890
                </p>
                <p className="text-text-body text-sm mb-4">a.n Arjuna Wijaya</p>
                <button className="flex items-center gap-2 text-primary hover:text-primary-dark font-bold text-sm bg-primary/10 px-4 py-2 rounded-lg transition-colors">
                <span className="material-symbols-outlined text-sm">
                    content_copy
                </span>
                Copy Number
                </button>
            </div>

            {/* BRI */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-warm-beige flex flex-col items-center">
                <img
                alt="BRI Logo"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpUyTQ-fRvbnqK2cUsjkT9LR7WeUnf4eJK1gzYg7ElFuuu-LufhurR-1U7F_aBW9GjzpLzT5sELvRhScy_4hrzCBudkS09EfEVgFVnFqoQ4yTgdTAnMfTvyLNwKdWtswWfLwFwi_DYZ_Lwuhj2YTSojKvbtLKAs6o9xPCGwctlJ88rZsZGb1dqYeHOxZVmuTdTfexr1ewQCoPYO5RRh7SvsFx2nOBNWEoHvnhyFrYJrozPZ2NDRKGl0-f_qNUevXkYqVphzlU68Q"
                className="h-8 mb-4 object-contain"
                />
                <p className="text-text-body text-sm mb-1">Account Number</p>
                <p className="text-charcoal font-bold text-xl mb-1 tracking-widest">
                098 765 4321
                </p>
                <p className="text-text-body text-sm mb-4">a.n Bunga Lestari</p>
                <button className="flex items-center gap-2 text-primary hover:text-primary-dark font-bold text-sm bg-primary/10 px-4 py-2 rounded-lg transition-colors">
                <span className="material-symbols-outlined text-sm">
                    content_copy
                </span>
                Copy Number
                </button>
            </div>
            </div>
        </div>
        </section>
    );
}
