"use client";

import { motion } from "framer-motion";
import { LayoutGrid } from "lucide-react"; // Using LayoutGrid as a close match for the icon

const services = [
    {
        title: "UI/UX Design",
        description: "User-Centered Interface Design / Usability-Focused Layouts / Information Architecture / Interaction",
    },
    {
        title: "Web & App Design",
        description: "Responsive Web Design / Mobile App Interface Design / Cross-Platform Consistency / Visual System Design",
    },
];

export function Services() {
    return (
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6">What I Do</h2>
                <p className="text-gray-400 max-w-2xl mb-16 text-lg">
                    I focus on designing digital experiences that balance user needs, functionality, and visual clarity.
                </p>

                <div className="space-y-12">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group border-t border-white/10 pt-8"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-2 bg-white/10 rounded-lg">
                                    <LayoutGrid className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-medium text-white">{service.title}</h3>
                            </div>

                            <p className="text-gray-500 text-lg">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                    <div className="border-t border-white/10" />
                </div>
            </motion.div>
        </section>
    );
}
