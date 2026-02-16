"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
    {
        title: "Project One",
        image: "https://placehold.co/800x600/1a1a1a/FFF", // Placeholder
        category: "Mobile App Design",
    },
    {
        title: "Project Two",
        image: "https://placehold.co/800x600/1a1a1a/FFF", // Placeholder
        category: "Web Application",
    },
    // Add more as needed
];

export function Projects() {
    return (
        <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-6">Projects</h2>
                <p className="text-muted-foreground max-w-2xl mb-12">
                    My work focuses on understanding users, simplifying flows, and creating meaningful digital experiences.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary border border-border"
                        >
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-6">
                                <h3 className="text-2xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {project.title}
                                </h3>
                                <p className="text-gray-300 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                                    {project.category}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
