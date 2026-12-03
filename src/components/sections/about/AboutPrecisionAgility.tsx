import MarkerText from "@/components/kit/MarkerText";
import Reveal from "@/components/kit/Reveal";
import { Shield, Zap, Cpu, Compass } from "lucide-react";

type AboutProps = {
  label?: string;
  title?: string;
  subtitle?: string;
};

export default function AboutPrecisionAgility({
  label = "About Solid Rock Design",
  title = "European Engineering Precision. US Market Agility.",
  subtitle = "Solid Rock Design is a Nevada-based LLC engineered for ambitious US startups, small businesses, and growth enterprises. We bridge world-class European technical craftsmanship with fast, high-converting execution tailored for the American market.",
}: AboutProps) {
  const pillars = [
    {
      icon: Cpu,
      tag: "Craft & Performance",
      title: "European Engineering Precision",
      description:
        "Obsessive attention to detail, modular architecture, and sub-second load times. We build robust digital foundations designed for maximum stability, accessibility, and 60fps interaction performance.",
    },
    {
      icon: Zap,
      tag: "Speed & Scale",
      title: "US Market Agility",
      description:
        "Fast turnaround, strategic positioning, and clear communication. Registered as a Nevada LLC, we move with the speed of top-tier Silicon Valley products to keep your brand ahead of competitors.",
    },
    {
      icon: Shield,
      tag: "Trust & Compliance",
      title: "Nevada LLC Reliability",
      description:
        "A secure, transparent US entity that acts as a dependable long-term technical partner for your business, ensuring intellectual property safety and accountable deliverables.",
    },
    {
      icon: Compass,
      tag: "Strategic Growth",
      title: "AI & Conversion Architecture",
      description:
        "We don't just build visually striking sites; we engineer high-converting user journeys and AI-driven automation workflows that directly scale your revenue and lead generation.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-background py-24 md:py-36 border-y border-border" id="about-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="fade" delay={0.1}>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent mb-4">
              {label}
            </p>
          </Reveal>
          
          <Reveal variant="up" delay={0.2}>
            <MarkerText as="h2" className="font-(family-name:--font-heading) text-3xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl leading-tight">
              {title}
            </MarkerText>
          </Reveal>

          <Reveal variant="fade" delay={0.3}>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-muted-foreground">
              {subtitle}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <Reveal key={pillar.title} variant="up" delay={0.1 * (idx + 1)}>
                <div className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:border-accent/40 hover:shadow-md h-full">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center justify-center rounded-xl bg-accent/10 p-3 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                        <IconComponent className="size-6" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">{pillar.tag}</span>
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-border/50 flex items-center text-xs font-semibold text-accent uppercase tracking-wider">
                    Learn More &rarr;
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
