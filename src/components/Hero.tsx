const SIGNALS = [
    ['0x0CF00400', 'Engine speed 2000 rpm'],
    ['0x18FEEE00', 'Coolant 85 °C'],
    ['0x18FEF100', 'Speed 32 km/h'],
]

export default function Hero() {
    return (
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-32 lg:grid-cols-[1.2fr_1fr] lg:pt-40">
            <div>
                <p className="font-semibold text-accent">Real Time Software Engineer · CNH</p>
                <h1 className="my-4 font-display text-5xl font-bold leading-[1.05] text-white md:text-7xl">
                    I write firmware that talks to machines.
                </h1>
                <p className="text-lg leading-relaxed">
                    I’m Aman Kumar. I work on embedded C, CAN and connected vehicle systems from Gurugram.
                </p>
            </div>
            <div className="rounded-2xl bg-panel p-7 text-sm">
                <p className="mb-2">Signal trace · simulated</p>
                <svg viewBox="0 0 440 120" className="w-full text-accent" role="img" aria-label="Square wave of a CAN frame">
                    <path
                        d="M0 90 H30 V30 H60 V90 H75 V30 H120 V90 H165 V30 H180 V90 H210 V30 H270 V90 H285 V30 H315 V90 H375 V30 H405 V90 H440"
                        fill="none" stroke="currentColor" strokeWidth="3"
                    />
                </svg>
                <dl className="border-t border-line pt-2">
                    {SIGNALS.map(([id, value]) => (
                        <div key={id} className="flex justify-between gap-4 py-2">
                            <dt>ID {id}</dt>
                            <dd className="text-right text-white">{value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}
