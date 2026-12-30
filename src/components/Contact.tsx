import Section from './Section'
import { CONTACT } from '@/lib/constants'

export default function Contact() {
    const links = [
        { label: 'Email me', href: `mailto:${CONTACT.email}` },
        { label: 'GitHub', href: CONTACT.github },
        { label: 'LinkedIn', href: CONTACT.linkedin },
    ]

    return (
        <Section id="contact" title="Get in touch">
            <p className="max-w-2xl text-lg leading-relaxed">
                I’m always glad to talk about embedded systems, IoT and production-grade engineering.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
                {links.map((l) => (
                    <a key={l.label} href={l.href} className="rounded-lg border border-line px-6 py-3 text-accent hover:border-accent">
                        {l.label}
                    </a>
                ))}
            </div>
        </Section>
    )
}
