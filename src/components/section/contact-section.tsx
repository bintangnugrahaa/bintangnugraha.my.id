import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { Mail, ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  return (
    <div className="border rounded-xl p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">
          {DATA.sections.contact.label}
        </span>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden"
      >
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2
          id="contact-heading"
          className="text-3xl font-bold tracking-tighter sm:text-5xl"
        >
          {DATA.sections.contact.heading}
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          {DATA.sections.contact.text}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            LinkedIn
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-accent transition-colors"
          >
            <Mail className="size-3.5" aria-hidden="true" />
            Email Me
          </a>
        </div>
      </div>
    </div>
  );
}
