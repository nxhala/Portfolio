"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Copy, Plus, Menu, X, Instagram, Linkedin, Twitter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b border-white/5 md:px-12">
            <Link href="/" className="text-xl font-medium tracking-tight text-white">
                Nihala Shirin
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
                <Link href="/projects" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Projects
                </Link>
                <Link href="/about" className="text-sm text-gray-400 hover:text-white transition-colors">
                    About
                </Link>
            </div>

            <div className="hidden md:block">
                <Button variant="default" className="bg-[#FF5722] hover:bg-[#FF5722]/90 text-white rounded-full px-6">
                    Contact
                </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
                className="md:hidden text-white"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X /> : <Menu />}
            </button>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-16 left-0 right-0 bg-background border-b border-white/10 p-6 md:hidden flex flex-col gap-4"
                    >
                        <Link
                            href="/projects"
                            className="text-lg text-gray-300 hover:text-white"
                            onClick={() => setIsOpen(false)}
                        >
                            Projects
                        </Link>
                        <Link
                            href="/about"
                            className="text-lg text-gray-300 hover:text-white"
                            onClick={() => setIsOpen(false)}
                        >
                            About
                        </Link>
                        <Button className="w-full bg-[#FF5722]">Contact</Button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
