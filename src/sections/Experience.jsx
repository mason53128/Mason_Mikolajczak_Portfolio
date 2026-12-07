import { SectionHeading } from "@/components/SectionHeading";
import { Tags } from "@/components/Tags";

const groups = [
    {
        heading: "Work",
        items: [
            {
                title: "Computer Support Assistant",
                place: "UW-Madison Department of Electrical and Computer Engineering",
                date: "Jan 2026 – Present",
                logo: "/uw-crest-color-web-digital.png",
                points: [
                    "Debugged complex software and OS-level conflicts across Windows, macOS, and Linux, using log analysis and diagnostic tools to find root causes and implement long-term stability fixes.",
                    "Maintained and optimized Linux, Windows Server, and macOS environments, including file system, kernel, and environment-specific dependency differences.",
                    "Acted as a technical consultant for researchers and faculty, translating project requirements into scalable hardware and software solutions.",
                    "Automated repetitive tasks such as OS imaging, data wiping, and patch management with scripting and remote management tools.",
                    "Triaged high-priority tickets with a tight-knit team, using shared documentation to resolve bottlenecks and improve workflow.",
                    "Managed the sensitive data lifecycle through secure OS wiping and network hardening to meet university security standards.",
                ],
            },
        ],
    },
    {
        heading: "Education",
        items: [
            {
                title: "University of Wisconsin-Madison",
                place: "BS in Data Science, Minor in Computer Science · Dean's List",
                date: "Sept 2023 – May 2027",
                logo: "/uw-crest-color-web-digital.png",
                tags: [
                    "Data Structures & Algorithms",
                    "Statistical Data Visualization",
                    "Intro to Artificial Intelligence",
                    "AI & Data Ethics",
                    "Data Science Modeling I & II",
                    "Data Science Programming I & II",
                    "Advanced Sports Analytics",
                    "Machine Organization & Programming",
                    "Linear Algebra & Differential Equations",
                    "Discrete Mathematics",
                ],
            },
            {
                title: "Waukesha County Technical College",
                place: "Certificate, IT Systems",
                date: "2022 – 2023",
                logo: "/WCTC.png",
                points: [
                    "Dual-enrollment program during my senior year of high school that let me start college early and sharpen my skills in website development, cybersecurity, Cisco networking, and programming.",
                    "Activities and societies: CyberPatriot.",
                ],
            },
        ],
    },
];

export const Experience = () => {
    return (
        <section id="experience" className="py-32">
            <div className="container mx-auto px-6 max-w-4xl">
                <SectionHeading label="Experience" title="Where I have worked" accent="and learned." />
                <div className="space-y-12">
                    {groups.map((group) => (
                        <div key={group.heading}>
                            <h3 className="text-2xl font-bold mb-6">{group.heading}</h3>
                            <div className="space-y-6 border-l border-primary/30 pl-6">
                                {group.items.map((item) => (
                                    <article key={item.title} className="relative glass rounded-2xl p-6 animate-fade-in">
                                        <span className="absolute -left-[1.9rem] top-8 w-3 h-3 rounded-full bg-primary" />
                                        <div className="flex items-start gap-4">
                                            <img src={item.logo} alt="" className="w-12 h-12 shrink-0 rounded-xl bg-white p-1 object-contain" />
                                            <div>
                                                <h4 className="text-lg font-semibold">{item.title}</h4>
                                                <p className="text-sm text-muted-foreground">{item.place}</p>
                                                <p className="text-xs text-primary mt-1">{item.date}</p>
                                            </div>
                                        </div>
                                        {item.points && (
                                            <ul className="mt-4 space-y-2 list-disc pl-5 text-sm text-muted-foreground marker:text-primary">
                                                {item.points.map((point) => (
                                                    <li key={point}>{point}</li>
                                                ))}
                                            </ul>
                                        )}
                                        {item.tags && (
                                            <div className="mt-4 space-y-3">
                                                <p className="text-sm font-medium">Relevant coursework</p>
                                                <Tags tags={item.tags} />
                                            </div>
                                        )}
                                    </article>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
