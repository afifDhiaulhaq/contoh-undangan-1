export default function CoupleSection() {
    return (
        <section
        id="couple"
        className="py-20 bg-ivory relative overflow-hidden"
        >
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-warm-beige/10 -skew-x-12 z-0 hidden lg:block" />

        <div className="max-w-6xl mx-auto px-4 relative z-10">
            {/* Heading */}
            <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">
                The Happy Couple
            </h2>
            <p className="text-text-body">
                We request the honor of your presence at the marriage of
            </p>
            </div>

            {/* Couple Grid */}
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Groom */}
            <div className="flex flex-col items-center text-center group">
                <div className="relative w-64 h-80 md:w-72 md:h-96 mb-8 transform transition-transform duration-500 group-hover:-translate-y-2">
                <div className="absolute inset-0 border-2 border-primary/30 translate-x-3 translate-y-3 rounded-t-full" />
                <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCm5SHbnGtuAtjMUcSx6_RfsR1OzkvQJ88QgLq0whvCFGekr6vrxsvjJ_pK16jfdrYclB0ojCzo1LJQNvzFbOWspbFHuJfm01Xgc4LaJhVgF9-Q59IkzgXKgqOAAJ1FEIc0Pvvlj5vLZd80v1T1aIEjg_RIuukrkWytcjdh65q_YVLLG-hcCFp1LlNUv3A6gKfh8Ms8q0yE3GCDAkY4Irek1Z_6MLh2D_VVjoQFpryiDxzUAyQgERtLNkkbf-6Z9TSyI5DlpjfO0w"
                    alt="Portrait of the Indonesian groom in traditional attire"
                    className="w-full h-full object-cover rounded-t-full shadow-lg relative z-10"
                />
                </div>

                <h3 className="font-serif text-3xl text-charcoal mb-2">
                Arjuna Wijaya
                </h3>
                <p className="text-primary font-medium mb-4">The Groom</p>
                <p className="text-text-body text-sm leading-relaxed max-w-xs">
                The son of <br />
                <strong>Mr. Hartono &amp; Mrs. Siti Aminah</strong>
                </p>

                <div className="mt-4 flex gap-3">
                <a
                    href="#"
                    className="text-text-body hover:text-primary transition-colors"
                    aria-label="Share groom profile"
                >
                    <span className="material-symbols-outlined">share</span>
                </a>
                </div>
            </div>

            {/* Bride */}
            <div className="flex flex-col items-center text-center group">
                <div className="relative w-64 h-80 md:w-72 md:h-96 mb-8 transform transition-transform duration-500 group-hover:-translate-y-2">
                <div className="absolute inset-0 border-2 border-primary/30 -translate-x-3 translate-y-3 rounded-t-full" />
                <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoZlkvWLeuXLBUxa189soYUMkqj91_pxx3DruZ8EfzThXFi5BKYNnWmaVg0GAwwKOZX3R2-r_OkustN_FM5O5e6Gh_q8stSA-LybseyHBPMV123tZ0o635yo0KcKfCVR9cSUlVV4IOEMfI-IyYCO6Iv1faomZcl6MgQJmHFTqfeknNGs0cj3sFnkXYE6nnY1ZGVSVtIaQ-HTNJvFC7cZ_AEBK8R8toAQse-J4eQMn024dhNnscNN_xb8HCKlsck6DdcyWINiSgFA"
                    alt="Portrait of the Indonesian bride in traditional Kebaya attire"
                    className="w-full h-full object-cover rounded-t-full shadow-lg relative z-10"
                />
                </div>

                <h3 className="font-serif text-3xl text-charcoal mb-2">
                Bunga Lestari
                </h3>
                <p className="text-primary font-medium mb-4">The Bride</p>
                <p className="text-text-body text-sm leading-relaxed max-w-xs">
                The daughter of <br />
                <strong>Mr. Bambang Santoso &amp; Mrs. Dewi Sri</strong>
                </p>

                <div className="mt-4 flex gap-3">
                <a
                    href="#"
                    className="text-text-body hover:text-primary transition-colors"
                    aria-label="Share bride profile"
                >
                    <span className="material-symbols-outlined">share</span>
                </a>
                </div>
            </div>
            </div>
        </div>
        </section>
    );
}
