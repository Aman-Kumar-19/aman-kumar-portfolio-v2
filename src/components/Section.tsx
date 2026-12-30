import { ReactNode } from 'react'

export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
    return (
        <section id={id} className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <h2 className="mb-8 font-display text-3xl font-medium text-white">{title}</h2>
            {children}
        </section>
    )
}
