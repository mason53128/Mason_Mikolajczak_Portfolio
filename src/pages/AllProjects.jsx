import { ArrowLeft } from "lucide-react";
import { ProjectGrid } from "@/components/ProjectGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/projects";

export const AllProjects = () => {
    return (
        <section className="py-32 min-h-screen">
            <div className="container mx-auto px-6">
                <a href="#projects" className="inline-flex items-center gap-2 mb-8 text-sm text-muted-foreground hover:text-primary">
                    <ArrowLeft className="w-4 h-4" />
                    Back to home
                </a>
                <SectionHeading label="All Projects" title="Everything so far," accent="newest to oldest." />
                <ProjectGrid projects={projects} />
            </div>
        </section>
    );
};
