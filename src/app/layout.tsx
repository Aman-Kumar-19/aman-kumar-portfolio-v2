// src/app/layout.tsx
import type { Metadata } from 'next'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/700.css'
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
        <body className="bg-background font-sans text-muted antialiased" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        </body>
        </html>
    )
}