// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import { SITE_META } from '@/lib/constants'

export const metadata: Metadata = {
    title: SITE_META.title,
    description: SITE_META.description,
    openGraph: { ...SITE_META, type: 'website' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
        <body className="bg-[#050505] text-neutral-100 antialiased" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        </body>
        </html>
    )
}