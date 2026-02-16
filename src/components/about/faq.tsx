"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";

const faqs = [
    {
        question: "What tools do you use for design?",
        answer: "I mainly use Figma for UI/UX design, wireframing, and interactive prototyping. I also work with no-code tools to build responsive websites.",
    },
    {
        question: "Can you build the website as well, or only design it?",
        answer: "Yes, I can design and build websites. I use Framer and Webflow for no-code builds, and I'm proficient in HTML, CSS, and React/Next.js for custom development.",
    },
    {
        question: "What kind of projects do you specialize in?",
        answer: "I specialize in designing user-centric interfaces for web and mobile applications, landing pages, and portfolio websites.",
    },
    {
        question: "What is your design process?",
        answer: "My process involves research & understanding, structuring & wireframing, visual design & prototyping, and finally testing & improving.",
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-4xl md:text-5xl font-semibold text-white mb-16">Frequently Asked Questions</h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border-b border-white/10"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full py-6 flex items-center justify-between text-left group"
                            >
                                <div className="flex items-center gap-4">
                                    <span className="text-gray-500 group-hover:text-white transition-colors">
                                        {openIndex === index ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                    </span>
                                    <span className="text-lg md:text-xl font-medium text-white group-hover:text-gray-300 transition-colors">
                                        {faq.question}
                                    </span>
                                </div>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="text-gray-400 pb-8 pl-9 leading-relaxed max-w-3xl">
                                            {faq.answer}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
