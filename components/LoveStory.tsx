export default function LoveStory() {
    return (
        <section className="py-20 bg-white overflow-x-hidden" id="story">
        <div className="max-w-4xl mx-auto px-4">
            {/* Header */}
            <div className="text-center mb-16">
            <span className="text-primary text-sm font-bold tracking-widest uppercase mb-2 block">
                Our Journey
            </span>
            <h2 className="font-serif text-4xl text-charcoal">Love Story</h2>
            </div>

            {/* Timeline */}
            <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-warm-beige -ml-px md:ml-0" />

            {/* Item 1 */}
            <div className="relative mb-12 md:mb-20">
                <div className="md:flex items-center justify-between w-full">
                <div className="hidden md:block w-5/12 text-right pr-8">
                    <h4 className="font-serif text-xl text-charcoal">First Meeting</h4>
                    <p className="text-primary text-sm font-bold mb-2">January 2020</p>
                    <p className="text-text-body text-sm">
                    We met at a coffee shop in Jakarta. A spilled latte led to a
                    conversation that lasted for hours.
                    </p>
                </div>

                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 -ml-1.5 w-3 h-3 bg-primary rounded-full border-2 border-white shadow" />

                <div className="ml-10 md:ml-0 w-full md:w-5/12 md:pl-8">
                    <div className="md:hidden mb-2">
                    <h4 className="font-serif text-xl text-charcoal">First Meeting</h4>
                    <p className="text-primary text-sm font-bold">January 2020</p>
                    </div>

                    {/* Gambar */}
                    <div className="relative w-full max-w-full overflow-hidden rounded-lg shadow-md aspect-[4/3] sm:aspect-[16/9] md:aspect-video">
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGVqD4E0p5uh8rfs_9gNJnQ8QKkV2xb0gJfqHQ8HTJbKpl7LTEzzrxpyD8emuBgZXpr-InPKnDHMI1oB0sShtT8wpLrJFPa4FojxaRGvHgoqFzttLSidwQBQbBJRn4f37MiNjUYX-I2Dzv-RKV_pbMMhFrWL1iK-zpPdy6c53YR8pOiyynWKve8-WlRw1mzGVsr12iAvSt9yKvb6487Jb6ZKKvQ77ac9x78-aoRkik8Oq6THguSdGVDPzfdv04xxpaI48kqXy4lQ"
                        alt="Couple laughing together in a cafe"
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                    />
                    </div>

                    <p className="md:hidden text-text-body text-sm mt-3">
                    We met at a coffee shop in Jakarta. A spilled latte led to a
                    conversation that lasted for hours.
                    </p>
                </div>
                </div>
            </div>

            {/* Item 2 */}
            <div className="relative mb-12 md:mb-20">
                <div className="md:flex items-center justify-between w-full flex-row-reverse">
                <div className="hidden md:block w-5/12 text-left pl-8">
                    <h4 className="font-serif text-xl text-charcoal">The Proposal</h4>
                    <p className="text-primary text-sm font-bold mb-2">December 2023</p>
                    <p className="text-text-body text-sm">
                    Under the stars in Bali, Arjuna got down on one knee. It was the easiest &quot;Yes&quot; Bunga ever said.
                    </p>
                </div>

                <div className="absolute left-4 md:left-1/2 -ml-1.5 w-3 h-3 bg-primary rounded-full border-2 border-white shadow" />

                <div className="ml-10 md:ml-0 w-full md:w-5/12 md:pr-8">
                    <div className="md:hidden mb-2">
                    <h4 className="font-serif text-xl text-charcoal">The Proposal</h4>
                    <p className="text-primary text-sm font-bold">December 2023</p>
                    </div>

                    <div className="relative w-full max-w-full overflow-hidden rounded-lg shadow-md aspect-[4/3] sm:aspect-[16/9] md:aspect-video">
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2Dj8LYfZTSohzHPcGs2Mt9UIwG6uTBndXnbr9RJnnkiuqibn_j3zY_68-5hiHC4ibqyU1N6im06W4yJ1xzTpvuqPpPIBtjNH-FggtTmrTHwus5vhoiuPh_g0FDTRThjilCHubYM-bMlUndRKqxQX3HMF6Myi2Mq-g-c8UaEFPCDnU_53c2VQlFJLLoPCZiF3ZNKBTBPBa1BdyUZz-V8RU5MT1dJWZOFoMfZMQwNBCiCFrw72-S_3qc6PvWIV3bSaspspky0Zb6A"
                        alt="Sunset proposal on a beach"
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                    />
                    </div>

                    <p className="md:hidden text-text-body text-sm mt-3">
                    Under the stars in Bali, Arjuna got down on one knee. It was the easiest &quot;Yes&quot; Bunga ever said.
                    </p>
                </div>
                </div>
            </div>

            {/* Item 3 */}
            <div className="relative">
                <div className="md:flex items-center justify-between w-full">
                <div className="hidden md:block w-5/12 text-right pr-8">
                    <h4 className="font-serif text-xl text-charcoal">The Wedding</h4>
                    <p className="text-primary text-sm font-bold mb-2">December 2024</p>
                    <p className="text-text-body text-sm">
                    The beginning of our forever. We can&apos;t wait to celebrate this moment with you.
                    </p>
                </div>

                <div className="absolute left-4 md:left-1/2 -ml-1.5 w-3 h-3 bg-primary rounded-full border-2 border-white shadow" />

                <div className="ml-10 md:ml-0 w-full md:w-5/12 md:pl-8">
                    <div className="md:hidden mb-2">
                    <h4 className="font-serif text-xl text-charcoal">The Wedding</h4>
                    <p className="text-primary text-sm font-bold">December 2024</p>
                    </div>

                    <div className="relative w-full max-w-full overflow-hidden rounded-lg shadow-md aspect-[4/3] sm:aspect-[16/9] md:aspect-video">
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDI--1JpHs4ZTyNdlgyoNqwX2p7dFlmToZufLyDIw8y6kHb_3KR-aww_YwNgIRz4y0_eJYx2_0kCenDBDNAUegW5kwcO9UTBq14dUYxbkwnmuQp-OP3QxHEA09dYhCBT8pMHRUqq95fnKlKKnR3gOjx8_fbWCZqnPIzSy0hoMuhTqNylUNkuRgTH7EY6n1tkM48WIIbuhuj2LocDQW_gGyo6_6-40XQSjqEjqQ5MdtzYr6ypRl2vQ1TsxyBQCjlWbPkPxnW34kQmw"
                        alt="Couple holding hands showing rings"
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                    />
                    </div>

                    <p className="md:hidden text-text-body text-sm mt-3">
                    The beginning of our forever. We can&apos;t wait to celebrate this moment with you.
                    </p>
                </div>
                </div>
            </div>
            </div>
        </div>
        </section>
    );
}
