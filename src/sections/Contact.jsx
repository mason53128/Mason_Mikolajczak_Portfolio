import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";

const email = "mason53129@gmail.com";

const contacts = [
    { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    { icon: FaLinkedin, label: "LinkedIn", value: "Mason Mikolajczak", href: "https://www.linkedin.com/in/mason-mikolajczak/" },
    { icon: FaGithub, label: "GitHub", value: "mason53128", href: "https://github.com/mason53128" },
];

const inputClasses = "w-full rounded-xl bg-surface border border-border px-4 py-3 text-foreground focus:outline-none focus:border-primary";

// The ID at the end of your form's address on formspree.io (https://formspree.io/f/<ID>). It is safe to commit.
const formspreeId = "mwlbppyq";

const statusMessages = {
    sent: "Thanks! Your message was sent.",
    error: `Your message could not be sent. Please email ${email} instead.`,
};

export const Contact = () => {
    const [status, setStatus] = useState("idle");

    const sendMessage = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus("sending");
        try {
            const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
                method: "POST",
                headers: { Accept: "application/json" },
                body: new FormData(form),
            });
            if (!response.ok) throw new Error(response.status);
            form.reset();
            setStatus("sent");
        } catch {
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="py-32">
            <div className="container mx-auto px-6 max-w-4xl">
                <SectionHeading label="Contact" title="Let's work" accent="together." />
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        {contacts.map((contact) => (
                            <a
                                key={contact.label}
                                href={contact.href}
                                target={contact.href.startsWith("http") ? "_blank" : undefined}
                                rel="noreferrer"
                                className="group flex items-center gap-4 glass rounded-2xl p-4 hover:border-primary/50"
                            >
                                <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20">
                                    <contact.icon className="w-6 h-6 text-primary" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm text-muted-foreground">{contact.label}</p>
                                    <p className="font-medium break-words">{contact.value}</p>
                                </div>
                            </a>
                        ))}
                    </div>

                    <form onSubmit={sendMessage} className="glass rounded-2xl p-6 glow-border space-y-4">
                        <label className="block space-y-2 text-sm">
                            <span>Name</span>
                            <input name="name" required className={inputClasses} />
                        </label>
                        <label className="block space-y-2 text-sm">
                            <span>Email</span>
                            <input name="email" type="email" required className={inputClasses} />
                        </label>
                        <label className="block space-y-2 text-sm">
                            <span>Message</span>
                            <textarea name="message" required rows={5} className={inputClasses} />
                        </label>
                        <input type="hidden" name="_subject" value="New message from your portfolio" />
                        {/* Spam trap: people never see this field, bots fill it in. */}
                        <input name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
                        <Button type="submit" disabled={status === "sending"} className="w-full cursor-pointer disabled:opacity-60">
                            {status === "sending" ? "Sending..." : "Send message"}
                            <Send className="w-4 h-4" />
                        </Button>
                        <p role="status" className="text-sm text-center text-primary">
                            {statusMessages[status]}
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
};
