'use client'

import { useState } from 'react'

const NAV_ITEMS = ['About', 'Projects', 'Skills', 'Experience']

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const links = [
        ...NAV_ITEMS.map((label) => ({ label, href: `#${label.toLowerCase()}` })),
        { label: 'Get in touch', href: '#contact' },
    ]

    return (
        <header className="fixed left-0 top-0 z-50 w-full bg-background/90 backdrop-blur">
            <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
                <a href="#" className="font-display text-xl font-bold text-white">AK</a>
                <div className="hidden gap-8 text-sm md:flex">
                    {links.map((l) => (
                        <a key={l.label} href={l.href} className="text-accent hover:text-white">{l.label}</a>
                    ))}
                </div>
                <button
                    type="button"
                    className="py-2 text-sm text-accent md:hidden"
                    aria-expanded={isOpen}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? 'Close' : 'Menu'}
                </button>
            </nav>
            {isOpen && (
                <div className="flex flex-col gap-5 border-b border-line px-6 pb-6 text-lg md:hidden">
                    {links.map((l) => (
                        <a key={l.label} href={l.href} onClick={() => setIsOpen(false)} className="text-white">{l.label}</a>
                    ))}
                </div>
            )}
        </header>
    )
}
