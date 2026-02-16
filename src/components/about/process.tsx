"use client";

import { motion } from "framer-motion";

const steps = [
    {
        number: "01",
        title: "Research & Understand",
        description: "I begin by understanding the problem, the target users, and the goals of the project. This helps me make informed design decisions based on real needs.",
    },
    {
        number: "02",
        title: "Structure & Wireframe",
        description: "Next, I create user flows and wireframes to plan the layout, structure, and navigation before moving into visual design.",
    },
    {
        number: "03",
        title: "Visual Design & Prototyping",
        description: "I design clean, consistent interfaces and build interactive prototypes to show how the product will function in real use.",
    },
    {
        number: "04",
        title: "Test & Improve",
        description: "Finally, I review the design, gather feedback, and refine the experience to ensure it is clear, usable, and effective.",
    },
];

export function Process() {
    return (
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-4xl md:text-5xl font-semibold text-white mb-16">My Design Process</h2>

                <div className="space-y-12">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group border-t border-white/10 pt-8"
                        >
                            <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-12">
                                <span className="text-xl font-mono text-gray-500">{step.number}</span>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-medium text-white mb-4">{step.title}</h3>
                                    <p className="text-gray-400 text-lg leading-relaxed max-w-3xl">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    <div className="border-t border-white/10" />
                </div>
            </motion.div>
        </section>
    );
}
