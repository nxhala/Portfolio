"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";

export default function RelovedPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="mb-24">
                        <h1 className="text-4xl md:text-6xl font-semibold text-foreground mb-6 leading-tight">
                            Reloved — Thrift Fashion Mobile App
                        </h1>
                        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-4xl mb-8">
                            Reloved is a mobile app designed to make buying and selling thrifted clothes simple, affordable, and sustainable. The app helps users discover pre-loved fashion, reduce waste, and give clothes a second life through an easy and trustworthy digital experience.
                        </p>
                        <Link
                            href="#"
                            className="text-foreground hover:text-primary transition-colors border-b border-foreground hover:border-primary pb-1 inline-flex items-center gap-2"
                        >
                            View project live <MoveUpRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {/* Hero Image */}
                    <div className="aspect-video w-full rounded-3xl overflow-hidden bg-secondary border border-border relative mb-24">
                        <Image
                            src="https://placehold.co/1920x1080/1a1a1a/FFF?text=Hero+Image:+Two+Phones+Mockup"
                            alt="Reloved App Hero"
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Project Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 mb-32">
                        {/* Left Column: Metadata */}
                        <div className="md:col-span-4 space-y-12">
                            <div>
                                <h3 className="text-foreground font-medium mb-1">Self-Initiated Concept Project</h3>
                            </div>

                            <div>
                                <h4 className="text-muted-foreground text-sm uppercase tracking-wider mb-2">PROJECT DURATION</h4>
                                <p className="text-foreground text-lg">3 Months</p>
                            </div>

                            <div>
                                <h4 className="text-muted-foreground text-sm uppercase tracking-wider mb-2">MY ROLE</h4>
                                <ul className="text-foreground text-lg space-y-1">
                                    <li>UX Research</li>
                                    <li>UI Design</li>
                                    <li>Prototyping</li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-muted-foreground text-sm uppercase tracking-wider mb-2">TOOLS USED</h4>
                                <p className="text-foreground text-lg">Figma, Stitch</p>
                            </div>
                        </div>

                        {/* Right Column: Problem/Solution/Value */}
                        <div className="md:col-span-8 space-y-12">
                            <div>
                                <h4 className="text-muted-foreground text-sm uppercase tracking-wider mb-4">PROBLEM</h4>
                                <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                                    Many people want to buy affordable and sustainable fashion, but current thrift shopping options feel unorganized, time-consuming, and unreliable. Users struggle with:
                                </p>
                                <ul className="text-muted-foreground text-lg leading-relaxed list-disc list-inside space-y-1">
                                    <li>Difficulty finding items in their size and style</li>
                                    <li>Lack of trust in product quality</li>
                                    <li>Complicated selling process for their own clothes</li>
                                    <li>Poor filtering and search experience in existing apps</li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-muted-foreground text-sm uppercase tracking-wider mb-4">SOLUTION</h4>
                                <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                                    Reloved is designed as a clean, easy-to-use thrift marketplace that makes both buying and selling simple. The app focuses on:
                                </p>
                                <ul className="text-muted-foreground text-lg leading-relaxed list-disc list-inside space-y-1">
                                    <li>Smart filters for size, brand, and condition</li>
                                    <li>Clear product photos and descriptions</li>
                                    <li>A smooth listing flow for sellers</li>
                                    <li>A friendly and modern interface that builds trust</li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-muted-foreground text-sm uppercase tracking-wider mb-4">VALUE DELIVERED</h4>
                                <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                                    Reloved creates value by:
                                </p>
                                <ul className="text-muted-foreground text-lg leading-relaxed list-disc list-inside space-y-1">
                                    <li>Encouraging sustainable fashion habits</li>
                                    <li>Making second-hand shopping feel modern and enjoyable</li>
                                    <li>Helping users earn money by selling unused clothes</li>
                                    <li>Reducing decision fatigue with better search and filters</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Approach Section */}
                    <div className="mb-32">
                        <h4 className="text-foreground uppercase tracking-wider mb-8 text-xl">APPROACH</h4>
                        <p className="text-muted-foreground text-lg leading-relaxed mb-12">
                            My design process followed a user-centered approach:
                        </p>

                        <div className="space-y-6">
                            <p className="text-muted-foreground text-lg"><strong className="text-foreground">Research:</strong> Conducted a survey to understand problems people face while thrift shopping</p>
                            <p className="text-muted-foreground text-lg"><strong className="text-foreground">Insights:</strong> Users wanted easier search, better trust, and a simple selling flow</p>
                            <p className="text-muted-foreground text-lg"><strong className="text-foreground">Wireframing:</strong> Sketched low-fidelity screens to plan layout and user flow</p>
                            <p className="text-muted-foreground text-lg"><strong className="text-foreground">UI Design:</strong> Designed a soft, clean visual style to make the app feel friendly and trustworthy</p>
                            <p className="text-muted-foreground text-lg"><strong className="text-foreground">Prototyping:</strong> Built an interactive Figma prototype to simulate the real app experience</p>
                        </div>
                    </div>

                    {/* Key Features Section */}
                    <div className="mb-32">
                        <h4 className="text-foreground uppercase tracking-wider mb-8 text-xl">KEY FEATURES</h4>

                        {/* Feature 1: Home Page */}
                        <div className="mb-24">
                            <h5 className="text-muted-foreground text-lg mb-6">Home Page — Easy Discovery</h5>
                            <ul className="text-muted-foreground text-lg leading-relaxed list-disc list-inside space-y-1 mb-12">
                                <li>Browse by categories for faster shopping</li>
                                <li>Highlighted sections like Verified Sellers, Eco-Friendly Under ₹999, and Trending Today</li>
                                <li>Popular brands showcased for quick access</li>
                                <li>Scrollable product feed for effortless browsing</li>
                            </ul>
                            <div className="aspect-video w-full rounded-3xl overflow-hidden bg-secondary border border-border relative">
                                <Image
                                    src="https://placehold.co/1920x1080/1a1a1a/FFF?text=Home+Page+Screens"
                                    alt="Reloved Home Page Screens"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Feature 2: Product Details */}
                        <div className="mb-24">
                            <h5 className="text-muted-foreground text-lg mb-6">Product Details Page — Confident Buying</h5>
                            <ul className="text-muted-foreground text-lg leading-relaxed list-disc list-inside space-y-1 mb-12">
                                <li>Swipeable product image gallery</li>
                                <li>Clear display of price, ratings, and product description</li>
                                <li>Item condition mentioned for transparency</li>
                                <li>Easy Add to Cart button for quick purchase</li>
                            </ul>
                            <div className="aspect-video w-full rounded-3xl overflow-hidden bg-secondary border border-border relative">
                                <Image
                                    src="https://placehold.co/1920x1080/1a1a1a/FFF?text=Product+Details+Page"
                                    alt="Reloved Product Details Page"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>

                </motion.div>
            </section>

            <Footer />
        </main>
    );
}
