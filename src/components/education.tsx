"use client";

import { motion } from "framer-motion";

const education = [
    {
        institution: "HACA Design School",
        title: "UI/UX Designing with AI",
        date: "Oct 2025 - Jan 2026",
        location: "Kozhikode, Kerala",
        description: "Focused on user research, wireframing, interface design, prototyping, and integrating AI tools into the design workflow.",
    },
    {
        institution: "Government Women's Polytechnic College",
        title: "Diploma in Computer Engineering",
        date: "2022-2025",
        location: "Ernakulam, Kerala",
        description: "Focused on multiple programming languages, core embedded system concepts, and computer engineering fundamentals.",
    },
];

export function Education() {
    return (
        <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-16">Education</h2>

                <div className="space-y-12">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="border-l-2 border-border pl-8 relative"
                        >
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary" />

                            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-2">
                                <div>
                                    <span className="text-sm text-muted-foreground block mb-1">{edu.location}</span>
                                    <h3 className="text-xl font-bold text-foreground">{edu.title}</h3>
                                    <p className="text-primary text-sm font-medium">{edu.institution}</p>
                                </div>
                                <span className="text-sm text-muted-foreground mt-2 md:mt-0">{edu.date}</span>
                            </div>

                            <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed">
                                {edu.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
