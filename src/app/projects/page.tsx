import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProjectsHeader } from "@/components/projects/projects-header";
import { ProjectsGrid } from "@/components/projects/projects-grid";

export default function ProjectsPage() {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />
            <ProjectsHeader />
            <ProjectsGrid />
            <Footer />
        </main>
    );
}
