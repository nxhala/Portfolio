import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AboutHero } from "@/components/about/about-hero";
import { Services } from "@/components/about/services";
import { Process } from "@/components/about/process";
import { FAQ } from "@/components/about/faq";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />
            <AboutHero />
            <Services />
            <Process />
            <FAQ />
            <Footer />
        </main>
    );
}
