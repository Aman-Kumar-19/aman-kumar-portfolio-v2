
import Section from "./Section";

type Experience = {
    company: string;
    role: string;
    period: string;
    location: string;
    achievements: string[];
};

const experiences: Experience[] = [
    {
        company: "CNH",
        role: "Real Time Software Engineer",
        period: "Oct 2026 – Present",
        location: "Gurugram, Haryana",
        achievements: [
            "Working on real-time software development in an automotive engineering environment.",
            "Applying embedded C, firmware development, and microcontroller fundamentals to embedded software engineering.",
            "Building expertise in software debugging, hardware-software integration, and reliable real-time systems."
        ]
    },
    {
        company: "CNH Industrial R&D",
        role: "Hardware / Embedded Firmware Intern",
        period: "Oct 2025 – Oct 2026",
        location: "Bangalore, Karnataka",
        achievements: [
            "Developed bare-metal embedded C firmware for an automotive telematics system, integrating microcontroller peripherals and external hardware.",
            "Implemented and debugged peripheral drivers for GPIO, timers, UART, SPI, I2C, ADC, PWM, and CAN.",
            "Integrated cellular connectivity and GNSS capabilities for connected-vehicle applications.",
            "Worked on MQTT and HTTPS device-to-cloud communication and secure connectivity concepts.",
            "Performed hardware bring-up, firmware validation, and systematic debugging of peripheral and communication issues.",
            "Created technical documentation to support firmware integration, testing, and maintainability."
        ]
    },
    {
        company: "Seculinx",
        role: "IoT Intern",
        period: "Sep 2024 – Jan 2025",
        location: "Vellore, Tamil Nadu",
        achievements: [
            "Designed and implemented an IoT-based smart lighting system using ESP32 for intelligent control and energy optimization.",
            "Integrated embedded hardware and software components and performed functional validation across the complete system.",
            "Developed technical documentation covering system architecture, implementation, testing, and troubleshooting procedures."
        ]
    },
    {
        company: "Maven Silicon Softech Pvt Ltd",
        role: "Embedded Engineer Intern",
        period: "Jun 2024 – Jul 2024",
        location: "Vellore, Tamil Nadu",
        achievements: [
            "Worked with senior engineers on digital system architecture and embedded application development using Embedded C.",
            "Developed a wearable obstacle-detection prototype for visually impaired users using embedded sensors and real-time processing.",
            "Documented implementation, testing, and troubleshooting procedures."
        ]
    },
    {
        company: "ASME – Team Veloce",
        role: "Technical Core Member",
        period: "Jun 2023 – Jul 2024",
        location: "Vellore, Tamil Nadu",
        achievements: [
            "Developed a real-time thrust measurement and telemetry system for RC aircraft using Arduino, load cells, and HX711 ADC instrumentation.",
            "Integrated load-cell measurement hardware and calibrated sensors for thrust measurement.",
            "Collected and processed experimental datasets using Python for CSV analysis, visualization, and performance evaluation."
        ]
    }
];

export default function Experience() {
    return (
        <Section id="experience" title="Experience">
            {experiences.map((exp) => (
                <article key={`${exp.company}-${exp.role}`} className="grid gap-4 border-t border-line py-7 md:grid-cols-[1fr_2fr]">
                    <div>
                        <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                        <p className="mt-1 text-sm text-accent">{exp.company}</p>
                        <p className="mt-1 text-sm">{exp.period} · {exp.location}</p>
                    </div>
                    <ul className="list-outside list-disc space-y-2 pl-5">
                        {exp.achievements.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </article>
            ))}
        </Section>
    );
}
