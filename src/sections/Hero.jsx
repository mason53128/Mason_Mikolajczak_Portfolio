import {Button} from "@/components/Button";
import {AnimatedBorderButton} from "@/components/AnimatedBorderButton";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const skills = [
    "Java",
    "Python",
    "C",
    "C#",
    "SQL",
    "R",
    "JavaScript",
    "Lua",
    "HTML",
    "CSS",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JUnit",
    "WordPress",
    "Git",
    "GitHub",
    "VS Code",
    "PyCharm",
    "Eclipse",
    "IntelliJ",
    "RStudio",
    "pandas",
    "NumPy",
    "Matplotlib",
    "Discord.py",
    "shiny",
    "Django"
]

export const Hero = () => {
    return <section className = "relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className = "absolute inset-0">
            <img src="/portfolio_bg.jpg" alt="Background" className="w-full h-full object-cover opacity-40" />
        </div>
        <div className = "absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />

        {/* Green Dots */}
        <div className = "absolute inset-0" overflow-hidden pointer-events-none>
            {[...Array(30)].map((_, index) => (
                <div className = "absolute w-1.5 h-1.5 rounded-full opacity-60"
                style={{
                    backgroundColor: "#20B2A6",
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animation: `${15 + Math.random() * 20}s ease-in-out infinite slow-drift`,
                    animationDelay: `${Math.random() * 5}s`,
                }}
                />
            ))}
        </div>

        {/* Content */}
        <div className = "container mx-auto px-6 pt-32 pb-20 relative z-10">
            <div className = "grid lg:grid-cols-2 gap-12 items-center">
                {/*Left Column - Text Content*/}
                <div className="space-y-8">
                    <div className="animate-fade-in">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                            Data Science Student
                        </span>
                    </div>

                    {/*Headline*/}
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animate-delay-100">
                            Crafting <span className="text-primary glow-text">Data-Driven</span>
                            <br />
                            Solutions with
                            <br />
                            <span className="font-serif italic font-normal text-white">precision</span>
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animate-delay-200">
                            Hello! I'm Mason Mikolajczak, a passionate Data Science student dedicated to transforming complex data into actionable insights.
                            With a strong foundation in statistical analysis, machine learning, and data visualization,
                            I thrive on solving real-world problems through data-driven solutions.
                            My journey in data science is fueled by curiosity and a commitment to continuous learning,
                            as I explore innovative ways to leverage data for impactful decision-making.
                        </p>
                    </div>

                    {/*CTA Buttons*/}
                    <div className="flex flex-wrap gap-4 animate-fade-in animate-delay-300">
                        <Button href="#contact" size="lg">Contact Me<ArrowRight className="w-5 h-5" /></Button>
                        <AnimatedBorderButton href="/MasonMikolajczakResume.pdf" download>
                            <Download className="w-5 h-5" />
                            Download CV
                        </AnimatedBorderButton>
                    </div>

                    {/*Social Links*/}
                    <div className="flex items-center gap-4 animate-fade-in animate-delay-400">
                        <span className="text-sm text-muted-foreground">Follow me: </span>
                        {[
                            { icon: FaGithub, label: "GitHub", href: "https://github.com/mason53128" },
                            { icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/mason-mikolajczak/" },
                            { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/the_mase1/" }
                        ].map((social, idx) => (
                            <a key={idx} href={social.href} aria-label={social.label} className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300">
                                <social.icon className="w-5 h-5" />
                            </a>
                        ))}
                    </div>
                </div>

                {/*Right Column - Image*/}
                <div className="relative animate-fade-in animation-delay-300">
                    {/*Profile Image*/}
                    <div className = "relative max-w-md mx-auto">
                        <div className = "absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse"/>
                        <div className = "relative glass rounded-3xl p-2 glow-border">
                            <img src="/mason_pfp.jpg" alt="Mason Mikolajczak" className = "w-full aspect-[4/5] object-cover rounded-2xl" />
                            {/* Floating Badge */}
                            <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"/>
                                    <span className="text-sm font-medium">Available For Work</span>
                                </div>
                            </div>
                            {/* Stats Badge */}
                            <div className= "absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animate-delay-500">
                                <div className="text-2xl font-bold text-primary">BS in Data Science</div>
                                <div className="text-2xl font-bold text-primary">Minor in Computer Science</div>
                                <div className="text-xs text-muted-foreground">University of Wisconsin-Madison</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Skills Section */}
            <div className = "mt-20 animate-fade-in animation-delay-600">
                <p className = "text-sm text-muted-foreground mb-6 text-center">Technologies I Work With</p>
                <div className = "relative overflow-hidden">
                    <div className = "flex animate-marquee">
                    {[...skills, ...skills].map((skill,idx) => (
                        <div key = {idx} className = "flex-shrink-0 px-8 py-4">
                            <span className = "text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">{skill}</span>
                        </div>
                    ))}
                    </div>
                </div>
            </div>

        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
                <a
                    href = "#about"
                    className = "flex flex-col items-center gap-2 text-muted-foreground over:text-primary"
                >
                    <span className = "text-xs uppercase tracking-wider">Scroll</span>
                    <ChevronDown className = "w-6 h-6 animate-bounce"/>
                </a>
        </div>

    </section>;
};