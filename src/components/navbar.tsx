"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Copy, Plus, Menu, X, Instagram, Linkedin, Twitter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);


    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b border-border md:px-12">
            <Link href="/" className="text-xl font-medium tracking-tight text-foreground">
                Nihala Shirin
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
                <Link href="/projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Projects
                </Link>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    About
                </Link>
            </div>

            <div className="hidden md:flex items-center gap-4">
                <Button variant="default" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6">
                    Contact
                </Button>
                <ThemeToggle />
            </div>

            {/* Mobile Menu Toggle */}
            <button
                className="md:hidden text-foreground"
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
                        className="absolute top-16 left-0 right-0 bg-background border-b border-border p-6 md:hidden flex flex-col gap-4 shadow-xl"
                    >
                        <Link
                            href="/projects"
                            className="text-lg text-muted-foreground hover:text-foreground"
                            onClick={() => setIsOpen(false)}
                        >
                            Projects
                        </Link>
                        <Link
                            href="/about"
                            className="text-lg text-muted-foreground hover:text-foreground"
                            onClick={() => setIsOpen(false)}
                        >
                            About
                        </Link>
                        <div className="flex items-center justify-between">
                            <span className="text-lg text-muted-foreground">Theme</span>
                            <ThemeToggle />
                        </div>
                        <Button className="w-full bg-primary text-primary-foreground">Contact</Button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
