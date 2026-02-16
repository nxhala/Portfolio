"use client";

import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import { Linkedin, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="min-h-screen flex flex-col justify-center px-6 pt-32 pb-12 md:px-12 max-w-7xl mx-auto overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl"
            >
                <span className="text-primary font-medium tracking-wide text-lg">UI/UX Design</span>

                <h1 className="mt-6 text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight text-foreground mb-8 text-balance">
                    I design thoughtful user experiences that balance usability, clarity, and visual appeal.
                </h1>

                <div className="flex flex-wrap gap-4 mb-12">
                    <Link href="https://behance.net" target="_blank" className="inline-flex items-center px-6 py-2 bg-secondary hover:bg-secondary/80 rounded-full text-secondary-foreground transition-colors border border-border font-medium">
                        Behance
                    </Link>
                    <Link href="https://linkedin.com" target="_blank" className="inline-flex items-center px-6 py-2 bg-secondary hover:bg-secondary/80 rounded-full text-secondary-foreground transition-colors border border-border font-medium">
                        LinkedIn
                    </Link>
                </div>

                <div className="mb-24">
                    <Link href="/projects">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-lg font-medium">
                            View my projects
                        </Button>
                    </Link>
                </div>

            </motion.div>

            {/* Infinite Icon Scroll */}
            <div className="w-full relative mt-auto">
                {/* Mask edges for fade effect (optional) */}
                <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

                <motion.div
                    className="flex gap-16 md:gap-24 w-max"
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 20,
                        ease: "linear",
                        repeat: Infinity
                    }}
                >
                    {/* First set of icons */}
                    <div className="flex gap-16 md:gap-24 items-center">
                        <IconItem Icon={Icons.Figma} />
                        <IconItem Icon={Icons.Notion} />
                        <IconItem Icon={Icons.Framer} />
                        <IconItem Icon={Icons.Figma} />
                        <IconItem Icon={Icons.Notion} />
                        <IconItem Icon={Icons.Framer} />
                    </div>
                    {/* Duplicate set for seamless loop */}
                    <div className="flex gap-16 md:gap-24 items-center">
                        <IconItem Icon={Icons.Figma} />
                        <IconItem Icon={Icons.Notion} />
                        <IconItem Icon={Icons.Framer} />
                        <IconItem Icon={Icons.Figma} />
                        <IconItem Icon={Icons.Notion} />
                        <IconItem Icon={Icons.Framer} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function IconItem({ Icon }: { Icon: any }) {
    return (
        <div className="p-4 bg-secondary/50 border border-border/50 rounded-2xl flex items-center justify-center transition-transform hover:scale-110 duration-300 text-foreground">
            <Icon className="w-8 h-8 md:w-10 md:h-10" />
        </div>
    )
}
