export default function Gallery() {
    return (
        <section className="py-20 bg-ivory" id="gallery">
        <div className="max-w-7xl mx-auto px-4">
            {/* Header */}
            <div className="text-center mb-16">
            <span className="text-primary text-sm font-bold tracking-widest uppercase mb-2 block">
                Our Moments
            </span>
            <h2 className="font-serif text-4xl text-charcoal">
                Prewedding Gallery
            </h2>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {/* Column 1 */}
            <div className="grid gap-4">
                <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfQkWrUWHMH7jqJ4EC-MpF2wavEoShrVxUoSN1S5vmjKK4gVbO_yoZGvtG1C6UOT1ovIVjztjn_w7-FkhkT9NpT5Hwwp0rhcqftYNaa6hDjVyPny9zVgu-FfXCrmXnq8DGoVBKgSgTEnbf1OwURJ7FQUQI1XI3AjlWWTlrCzjqcxyH3c4tZfdE8BWZbzNc51OfAQ3mIhPftp4AYj7eZ_uXNCiS-XbeyBtPXqFdvDGulpXE6jtfFVfXveszP5JvvIvlfr7CCmGSow"
                alt="Couple posing in traditional batik clothes"
                className="h-auto max-w-full rounded-lg shadow-md transition hover:opacity-90"
                loading="lazy"
                />
                <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-WtUD7htHdQQ5VlCOgpDFCMD4UOjerCmXFXzp2dpw35x5Nx3UggzI7yz-vcRVMahbwWghy9qQHiAAgKWISIZtcWWepBzXnrgT1JWxjLmpKiBg0dv8FJptf0Q7phOSQxQrLKesylS6RiDyLXHpx02mymG-1gxM86BLIJVqufCAktgTW5j-tbMbYLD4O-xFzEf2HjCI39dvcU4lBE6avR9OoLHEt83Zgxng13YKtRj31efjhaHvuFeb6KTK_6I8h4sVLw3KzoD2-Q"
                alt="Detail shot of wedding ring and flowers"
                className="h-auto max-w-full rounded-lg shadow-md transition hover:opacity-90"
                loading="lazy"
                />
            </div>

            {/* Column 2 */}
            <div className="grid gap-4">
                <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKmAOI_7OR1ECmk2ZqIXox8gw0iRJF-Dc6Tbmjz-wHdCqopAYfFSU2GP0ET45ev_qfrufDz7uuqene-LvsjeD3l5AhS6AXG5s1IqnldSL5JvMlWyEyruu2WKfhxXgh1JO7l_ZeZcuhyrchFidTTxEMpoePQjdiKM0VtN7JZTGPUYtHtTr0CunrTvEOADSObXVDT9_bQs5O4BZ6dHRD16wtT0v-S634j78YCDBC2XPxsgmpizJtautDzox_khZile2oQ55dEyH0xg"
                alt="Bride smiling holding bouquet"
                className="h-auto max-w-full rounded-lg shadow-md transition hover:opacity-90"
                loading="lazy"
                />
                <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQUxqIDg_MxXwUqnztuDPr7fnzWOhdfa-8VsqmmJbHth-0gKxdFllZgaH7E_DqOYAEAk1pWvibl5BHHspNRU-x9rjfa3lMcwoZ8DWACkouyHfq2jPROa9b5Y1UHzIq_V4HCEh0UCk3Zd2EdcvOOZR4cqRPtqTE9Q3fS6D89TlRHPYOt-3ziAKlLzAaSvngSvDn4kUTiPTvEZydRd6HNJ6RpI8Tp9AEpib5ZjlFen104M0XbGVrEfB8-p4kYnpSZ6E0D-vOxqATkw"
                alt="Groom adjusting his tie"
                className="h-auto max-w-full rounded-lg shadow-md transition hover:opacity-90"
                loading="lazy"
                />
            </div>

            {/* Column 3 */}
            <div className="grid gap-4">
                <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBryULlkWpHhI70Kjn8cIsynmTk7w8KHUwngP7u74nC5yQOujP7b7DQOdXGdznX7_dTARDfMxlmEkkOD91XYmSOlOM-nt8ABTJm8NiE4aN3VKzc3sQnqJ-RraGZAVhY7mRG39vmlTzXBfyLWRQ1uk0UPAVKPloghAm578kfvSgqp_o_8_GtJLE5oPeRTz078HXGt4teNLCbgujaK7TUU5G35rll70DoqW_yw-gw9N2kHz7Y3NMsRqVH7SZBPIWQ-q7BMKh84OrIA"
                alt="Couple walking away holding hands"
                className="h-auto max-w-full rounded-lg shadow-md transition hover:opacity-90"
                loading="lazy"
                />
                <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj0ejbR1bIw-20J-Vcr9LouswdfKYVvY68Da3dlJ9uGt1OIVFqD9YBYbbm1LqWgfSyezE8BV9Yd9JRiDhuXwhLRhEGmqNtxpZIUIsKohdA7ztktN8_YtXRSn7A66A8cyamdpNLLq4bjHTnqVE8KRT3ainwjR9tXy4Qo2X8tEdtBeXRNBlQWuyvNeqWf5Zb9nngdid2NUdCC2PtY-oYkB5K1z9Td50Fm5wOlKSfzHiZQvm8i3_tIlQtoEqDCgGxgHc6iKjkWsu1Cg"
                alt="Traditional Javanese wedding decoration"
                className="h-auto max-w-full rounded-lg shadow-md transition hover:opacity-90"
                loading="lazy"
                />
            </div>

            {/* Column 4 */}
            <div className="grid gap-4">
                <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZHxJ22Mv0XwywaYjYBToIR1C42cgurayjrGQUj3A0tH6iebNXWPeza_cyiqMGkGXw4Qpinfdw0lGzb6I0VPDKAmTcCKMV3mzgom-KGVeWSlm7v8xZd1mlFduOp_gFM3N9KQIhZt1GvrTQQQrQ32-4fCXlabqcce5OJEXRkwRJ6O4VHh-I8Su7ZQuAimewZQVzQM-V4Gxng4q5Ff0eitLk3yXMVOueqL6RkxRuxvI78v5NE_EF-9bCvSpbmEpoJHu-TRPf1jOLUw"
                alt="Couple silhouette at sunset"
                className="h-auto max-w-full rounded-lg shadow-md transition hover:opacity-90"
                loading="lazy"
                />

                <div className="bg-primary/10 rounded-lg flex items-center justify-center h-48 md:h-auto">
                <span className="text-primary italic font-serif text-lg">
                    See Video
                </span>
                </div>
            </div>
            </div>
        </div>
        </section>
    );
}
