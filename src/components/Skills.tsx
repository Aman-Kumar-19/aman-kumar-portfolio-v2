
import Section from "./Section";

const skills: Record<string, string[]> = {
    "Embedded Systems & Firmware": [
        "C",
        "Embedded C",
        "Bare-metal Firmware",
        "PIC32CX SG61",
        "STM32",
        "ESP32",
        "Peripheral Drivers",
        "Firmware Architecture",
        "PCB Bring-up"
    ],

    "MCU Peripherals & Protocols": [
        "GPIO",
        "UART",
        "SPI",
        "I²C",
        "ADC",
        "PWM",
        "Timers",
        "CAN",
        "J1939",
        "Interrupts"
    ],

    "Automotive & IoT": [
        "CAN Bus",
        "Automotive Telematics",
        "GNSS / GPS",
        "Cellular Communication",
        "Quectel EC200U",
        "MQTT",
        "HTTPS",
        "TLS / SSL",
        "Azure IoT Hub",
        "Device Telemetry"
    ],

    "Hardware & PCB": [
        "KiCad",
        "Schematic Design",
        "PCB Design",
        "PCB Layout",
        "Hardware Bring-up",
        "Logic Analyzer",
        "Oscilloscope",
        "Hardware Debugging"
    ],

    "Software & Engineering Tools": [
        "Python",
        "Flask",
        "XML Processing",
        "Pandas",
        "Jupyter",
        "Git",
        "GitHub",
        "VS Code",
        "MPLAB X",
        "NetSim"
    ]
};

export default function Skills() {
    return (
        <Section id="skills" title="Skills">
            <dl>
                {Object.entries(skills).map(([category, items]) => (
                    <div key={category} className="grid gap-2 border-t border-line py-5 md:grid-cols-[1fr_2fr]">
                        <dt className="font-semibold text-white">{category}</dt>
                        <dd>{items.join(" · ")}</dd>
                    </div>
                ))}
            </dl>
        </Section>
    );
}
