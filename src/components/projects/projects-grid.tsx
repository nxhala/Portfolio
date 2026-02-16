"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link"; // Import Link correctly

const projects = [
    {
        title: "Reloved",
        type: "App Design",
        description: "A sustainable thrift shopping app that makes buying and selling pre-loved fashion simple and rewarding",
        image: "https://placehold.co/1200x800/1a1a1a/FFF", // Placeholder for phone mockup
        tags: ["UI/UX", "Visual Design", "Figma"],
        colSpan: 1,
    },
    {
        title: "Reloved Landing Page",
        type: "Web Design",
        description: "A modern landing page designed to showcase the Reloved thrift app and encourage users to explore sustainable fashion",
        image: "https://placehold.co/1200x800/050505/FFF", // Placeholder for laptop mockup
        tags: ["UI Design", "Web Design", "Figma"],
        colSpan: 1,
    },
];

export function ProjectsGrid() {
    return (
        <section className="pb-24 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="group relative aspect-[4/3] rounded-3xl overflow-hidden bg-zinc-900"
                    >
                        <Link href={project.title === "Reloved" ? "/projects/reloved" : "#"} className="block w-full h-full relative cursor-pointer">
                            {/* Background Image */}
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-40"
                            />

                            {/* Hover "Case" Badge */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                                <div className="w-24 h-24 rounded-full bg-[#1a1a1a]/80 backdrop-blur-sm flex items-center justify-center text-white text-sm font-medium border border-white/10">
                                    Case
                                </div>
                            </div>

                            {/* Content Overlay */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                                <h3 className="text-3xl md:text-4xl font-semibold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {project.title}
                                </h3>

                                <p className="text-gray-300 text-lg mb-6 max-w-md translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                                    {project.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-sm text-gray-200 border border-white/5"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
