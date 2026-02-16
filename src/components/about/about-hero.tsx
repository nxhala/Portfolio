"use client";

import { motion } from "framer-motion";

export function AboutHero() {
    return (
        <section className="pt-32 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="text-5xl md:text-7xl font-semibold text-white mb-12">About Me</h1>

                <div className="space-y-6 max-w-3xl text-gray-400 text-lg md:text-xl leading-relaxed">
                    <p>
                        I'm a UI/UX designer focused on creating meaningful digital experiences that are simple, usable, and visually clear. I enjoy solving real user problems through research, structured thinking, and thoughtful interface design. My goal is to design products that are not just attractive, but genuinely helpful and easy to use.
                    </p>
                    <p>
                        I approach every project with curiosity and a user-first mindset, ensuring that design decisions are based on understanding user needs rather than assumptions.
                    </p>
                </div>

                <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div>
                        <h3 className="text-5xl md:text-6xl font-medium text-white mb-2">1+</h3>
                        <p className="text-sm tracking-wider text-gray-400 uppercase">PROJECT COMPLETED</p>
                    </div>
                    <div>
                        <h3 className="text-5xl md:text-6xl font-medium text-white mb-2">2</h3>
                        <p className="text-sm tracking-wider text-gray-400 uppercase">PLATFORMS<br />DESIGNED(APP & WEB)</p>
                    </div>
                    <div>
                        <h3 className="text-5xl md:text-6xl font-medium text-white mb-2">Figma</h3>
                        <p className="text-sm tracking-wider text-gray-400 uppercase">PRIMARY DESIGN TOOL</p>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
