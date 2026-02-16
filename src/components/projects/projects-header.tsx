"use client";

import { motion } from "framer-motion";

export function ProjectsHeader() {
    return (
        <section className="pt-32 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="text-5xl md:text-7xl font-semibold text-foreground mb-8">Projects</h1>
                <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-4xl">
                    Everything's right here: flavorful, digital-centric brand frameworks, captivating and productive promotional websites, and electronic solutions that perform. Have a glance.
                </p>
            </motion.div>
        </section>
    );
}
