'use client';

import { useState } from 'react';

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full bg-ivory/90 backdrop-blur-md border-b border-warm-beige/30 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-2xl">
                favorite
                </span>
                <span className="font-serif text-2xl font-bold text-charcoal tracking-wide">
                A &amp; B
                </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
                <a
                href="#couple"
                className="text-charcoal hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider"
                >
                Couple
                </a>
                <a
                href="#story"
                className="text-charcoal hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider"
                >
                Story
                </a>
                <a
                href="#event"
                className="text-charcoal hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider"
                >
                Event
                </a>
                <a
                href="#gallery"
                className="text-charcoal hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider"
                >
                Gallery
                </a>
                <a
                href="#rsvp"
                className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-full hover:bg-primary-dark transition-colors"
                >
                RSVP
                </a>
            </div>

            {/* Mobile Button */}
            <div className="md:hidden flex items-center">
                <button
                onClick={() => setOpen(!open)}
                className="text-charcoal hover:text-primary p-2"
                aria-label="Toggle Menu"
                >
                <span className="material-symbols-outlined">menu</span>
                </button>
            </div>
            </div>

            {/* Mobile Menu */}
            {open && (
            <div className="md:hidden pb-4 pt-2 space-y-3">
                {[
                { label: 'Couple', href: '#couple' },
                { label: 'Story', href: '#story' },
                { label: 'Event', href: '#event' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'RSVP', href: '#rsvp' },
                ].map((item) => (
                <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block text-charcoal hover:text-primary transition-colors text-sm font-medium uppercase tracking-wider"
                >
                    {item.label}
                </a>
                ))}
            </div>
            )}
        </div>
        </nav>
    );
}
