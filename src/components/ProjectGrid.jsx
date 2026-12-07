import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Code2, ExternalLink, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Tags } from "@/components/Tags";
import { dateRange } from "@/data/projects";

const Media = ({ project, expanded }) => {
    const { media, title } = project;
    if (!media)
        return (
            <div className="w-full aspect-video flex items-center justify-center bg-gradient-to-br from-primary/20 via-surface to-card">
                <Code2 className="w-12 h-12 text-primary" />
            </div>
        );

    const className = `w-full bg-card ${expanded ? "max-h-[55vh] object-contain" : "aspect-video object-cover object-top"}`;
    return /\.(mp4|webm)$/i.test(media) ? (
        // "#t=0.1" makes the browser show a frame as the thumbnail
        <video src={expanded ? media : `${media}#t=0.1`} controls={expanded} muted playsInline preload="metadata" className={className} />
    ) : (
        <img src={media} alt={title} className={className} />
    );
};

const ProjectDialog = ({ project, onClose }) => {
    const ref = useRef(null);

    useLayoutEffect(() => {
        if (!ref.current.open) ref.current.showModal();
    }, []);

    return (
        <dialog
            ref={ref}
            aria-label={project.title}
            onCancel={(e) => {
                e.preventDefault();
                onClose();
            }}
            onClose={onClose}
            onClick={(e) => e.target === ref.current && onClose()}
            style={{ viewTransitionName: "project" }}
            className="m-auto w-[min(48rem,calc(100%-2rem))] max-h-[90dvh] overflow-y-auto rounded-2xl glass-strong glow-border text-foreground backdrop:bg-background/80 backdrop:backdrop-blur-sm"
        >
            <div className="relative">
                <button
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute top-3 right-3 z-10 p-2 rounded-full glass-strong hover:text-primary cursor-pointer"
                >
                    <X className="w-5 h-5" />
                </button>
                <Media project={project} expanded />
                <div className="p-6 md:p-8 space-y-4">
                    <p className="text-sm text-muted-foreground">{dateRange(project)}</p>
                    <h3 className="text-3xl font-bold">{project.title}</h3>
                    <Tags tags={project.tags} />
                    <p className="text-muted-foreground whitespace-pre-line">{project.description}</p>
                    {project.links.length > 0 && (
                        <div className="flex flex-wrap gap-3 pt-2">
                            {project.links.map((link) => (
                                <a
                                    key={link.url}
                                    href={link.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm hover:bg-primary/10 hover:text-primary"
                                >
                                    {link.url.includes("github.com") ? <FaGithub className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </dialog>
    );
};

export const ProjectGrid = ({ projects }) => {
    const [selected, setSelected] = useState(null);
    const opener = useRef(null);

    // The card and the dialog share one view-transition-name, so the browser morphs one into the other.
    const transition = (update) => {
        if (document.startViewTransition) return document.startViewTransition(() => flushSync(update)).finished;
        flushSync(update);
        return Promise.resolve();
    };

    const open = (project, button) => {
        const card = button.parentElement;
        opener.current = button;
        card.style.viewTransitionName = "project";
        transition(() => {
            card.style.viewTransitionName = "";
            setSelected(project);
        });
    };

    const close = () => {
        const button = opener.current;
        const card = button.parentElement;
        transition(() => {
            setSelected(null);
            card.style.viewTransitionName = "project";
        }).finally(() => {
            card.style.viewTransitionName = "";
            button.focus({ preventScroll: true });
        });
    };

    return (
        <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, idx) => (
                    <div key={project.title} className="animate-fade-in" style={{ animationDelay: `${(idx + 1) * 100}ms` }}>
                        <article className="relative h-full flex flex-col glass rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
                            <Media project={project} />
                            <div className="p-6 space-y-3">
                                <p className="text-xs text-muted-foreground">{dateRange(project)}</p>
                                <h3 className="text-lg font-semibold">{project.title}</h3>
                                <p className="text-sm text-muted-foreground line-clamp-3">{project.description}</p>
                                <Tags tags={project.tags} />
                            </div>
                            <button
                                onClick={(e) => open(project, e.currentTarget)}
                                aria-label={`Open ${project.title}`}
                                className="absolute inset-0 rounded-2xl cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                            />
                        </article>
                    </div>
                ))}
            </div>
            {selected && <ProjectDialog project={selected} onClose={close} />}
        </>
    );
};
