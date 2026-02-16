"use client";

import Link from "next/link";
import { MoveUpRight } from "lucide-react";

export function Footer() {
    return (
        <footer className="py-24 px-6 md:px-12 border-t border-border bg-background">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
                <div>
                    <h2 className="text-5xl md:text-7xl font-semibold text-foreground tracking-tight mb-8">
                        Let's Talk
                    </h2>
                    <a
                        href="mailto:designsbynihala@gmail.com"
                        className="text-2xl md:text-3xl text-muted-foreground hover:text-primary transition-colors border-b border-border hover:border-primary pb-1 inline-flex items-center gap-2 group"
                    >
                        designsbynihala@gmail.com
                        <MoveUpRight className="w-6 h-6 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                <div className="flex flex-col md:flex-row gap-12 md:gap-24">
                    <div className="flex flex-col gap-4">
                        <h3 className="text-foreground font-medium">Projects</h3>
                        <Link href="#projects" className="text-muted-foreground hover:text-foreground transition-colors">Mobile App</Link>
                        <Link href="#projects" className="text-muted-foreground hover:text-foreground transition-colors">Web Design</Link>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="text-foreground font-medium">Socials</h3>
                        <Link href="https://behance.net" target="_blank" className="text-muted-foreground hover:text-foreground transition-colors">Behance</Link>
                        <Link href="https://linkedin.com" target="_blank" className="text-muted-foreground hover:text-foreground transition-colors">LinkedIn</Link>
                    </div>
                </div>
            </div>

            <div className="mt-24 flex justify-between items-center text-sm text-muted-foreground">
                <p>© 2026 Nihala Shirin. All rights reserved.</p>
                <p>Made with Next.js</p>
            </div>
        </footer>
    );
}
