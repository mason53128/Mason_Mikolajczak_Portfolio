export const SectionHeading = ({ label, title, accent }) => (
    <div className="space-y-4 mb-16 text-center animate-fade-in">
        <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">{label}</span>
        <h2 className="text-4xl md:text-5xl font-bold leading-tight text-secondary-foreground">
            {title}
            <span className="font-serif italic font-normal text-white"> {accent}</span>
        </h2>
    </div>
);
