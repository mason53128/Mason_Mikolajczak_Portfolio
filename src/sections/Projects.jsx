import { ArrowRight } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { ProjectGrid } from "@/components/ProjectGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/projects";

export const Projects = () => {
    return (
        <section id="projects" className="py-32">
            <div className="container mx-auto px-6">
                <SectionHeading label="Projects" title="Things I have built," accent="most recent first." />
                <ProjectGrid projects={projects.slice(0, 3)} />
                <div className="mt-12 flex justify-center">
                    <AnimatedBorderButton href="#/projects">
                        View all projects
                        <ArrowRight className="w-5 h-5" />
                    </AnimatedBorderButton>
                </div>
            </div>
        </section>
    );
};
