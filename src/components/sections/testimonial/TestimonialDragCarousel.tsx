import { useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import MarkerText from "@/components/kit/MarkerText";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  imageSrc: string;
  imageAlt?: string;
  link?: { text: string; href: string };
};

type TestimonialDragCarouselProps = {
  label: string;
  title: string;
  description: string;
  items: Testimonial[];
  cta: { title: string; text: string; button: string; href: string };
  dragText?: string;
};

const TestimonialDragCarousel = ({ label, title, description, items, cta, dragText = "Drag" }: TestimonialDragCarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ dragFree: true, align: "start", containScroll: "trimSnaps" });
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const viewportRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!emblaApi) return;
    const update = () => {
      setProgress(Math.max(0, Math.min(1, emblaApi.scrollProgress())));
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
    };
    update();
    emblaApi.on("scroll", update).on("reInit", update).on("select", update);
    return () => {
      emblaApi.off("scroll", update).off("reInit", update).off("select", update);
    };
  }, [emblaApi]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const cursor = cursorRef.current;
    if (!viewport || !cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const aim = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let shown = false;
    let raf = 0;
    const tick = () => {
      pos.x += (aim.x - pos.x) * 0.2;
      pos.y += (aim.y - pos.y) * 0.2;
      cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${shown ? 1 : 0.4})`;
      raf = shown ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      aim.x = e.clientX;
      aim.y = e.clientY;
      if (!shown) {
        pos.x = aim.x;
        pos.y = aim.y;
      }
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      onMove(e);
      shown = true;
      cursor.style.opacity = "1";
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      shown = false;
      cursor.style.opacity = "0";
    };
    viewport.addEventListener("pointerenter", onEnter);
    viewport.addEventListener("pointermove", onMove);
    viewport.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      viewport.removeEventListener("pointerenter", onEnter);
      viewport.removeEventListener("pointermove", onMove);
      viewport.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const card = {
    hidden: { opacity: 0, y: 60 },
    shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section className="relative overflow-hidden bg-black py-28 text-white md:py-40" aria-label={label}>
      <div className="mx-auto mb-12 flex max-w-[70em] flex-col gap-4 px-6 md:mb-16 md:px-[10vw] md:max-w-none">
        <p className="text-xs uppercase tracking-[0.25em] text-white/50">{label}</p>
        <MarkerText as="h2" className="text-platinum font-(family-name:--font-heading) text-[clamp(3rem,7vw,7rem)] leading-[0.9] tracking-tight">
          {title}
        </MarkerText>
        <p className="max-w-md text-base text-white/60 md:text-lg">{description}</p>
      </div>

      <div ref={viewportRef} className="cursor-grab overflow-hidden active:cursor-grabbing md:cursor-none">
        <div ref={emblaRef}>
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="shown"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.08 } } }}
            className="flex gap-4 pl-6 md:gap-[1vw] md:pl-[10vw] [&>*:last-child]:mr-6 md:[&>*:last-child]:mr-[10vw]">
            {items.map((item) => (
              <motion.article key={item.name} className="relative flex min-h-[28rem] w-[min(24rem,82vw)] shrink-0 select-none flex-col overflow-hidden rounded-[1.5rem] p-8 md:min-h-[max(28vw,24rem)] md:w-[max(26vw,20rem)] md:p-[2.25vw] bg-white/[0.025] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075),inset_0_0_5vw_rgba(255,255,255,0.05)] bg-[radial-gradient(140%_107%_at_50%_10%,transparent_40%,rgba(255,255,255,0.05)_75%,rgba(255,255,255,0.1)_100%)] transition-colors duration-500 hover:bg-white/[0.05]" variants={card}>
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-position:center] [background-size:5.2vw_5.2vw] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent),linear-gradient(to_bottom,transparent,#000_10%,#000_90%,transparent)]" />
                <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-[#111] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)] md:size-[5.5vw]">
                      <img src={item.imageSrc} alt={item.imageAlt ?? item.name} draggable={false} loading="lazy" decoding="async" className="size-full object-cover grayscale-[0.25]" />
                    </div>
                    {item.link && (
                      <a
                        href={item.link.href}
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs text-white/80 transition-colors duration-300 hover:border-white/30 hover:bg-white/10 hover:text-white"
                      >
                        {item.link.text}
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="font-(family-name:--font-heading) text-[clamp(1.35rem,1.6vw,1.75rem)] leading-[1.15] text-white/90">“{item.quote}”</p>
                  <div className="flex flex-col gap-0.5 border-t border-white/10 pt-4">
                    <p className="text-sm font-medium text-white">{item.name}</p>
                    <p className="text-sm text-white/50">{item.role}</p>
                  </div>
                </div>
              </motion.article>
            ))}

            <motion.article className="relative flex min-h-[28rem] w-[min(24rem,82vw)] shrink-0 select-none flex-col overflow-hidden rounded-[1.5rem] p-8 md:min-h-[max(28vw,24rem)] md:w-[max(26vw,20rem)] md:p-[2.25vw] bg-white/[0.025] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075),inset_0_0_5vw_rgba(255,255,255,0.05)] bg-[radial-gradient(140%_107%_at_50%_10%,transparent_40%,rgba(255,255,255,0.05)_75%,rgba(255,255,255,0.1)_100%)] transition-colors duration-500 hover:bg-white/[0.05]" variants={card}>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-position:center] [background-size:5.2vw_5.2vw] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent),linear-gradient(to_bottom,transparent,#000_10%,#000_90%,transparent)]" />
              <div className="relative z-10 flex h-full flex-col items-center justify-center gap-3 text-center">
                <h3 className="text-platinum font-(family-name:--font-heading) text-[clamp(1.75rem,2.2vw,2.5rem)] leading-[1.05]">{cta.title}</h3>
                <p className="text-sm text-white/55">{cta.text}</p>
                <a href={cta.href} className="mt-4 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform duration-300 hover:scale-[1.04]">
                  {cta.button}
                </a>
              </div>
            </motion.article>
          </motion.div>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between gap-8 px-6 md:px-[10vw]">
        <div className="h-px w-full max-w-xs overflow-hidden bg-white/15">
          <div className="h-full origin-left bg-white" style={{ transform: `scaleX(${Math.max(progress, 0.04)})` }} />
        </div>
        <div className="flex gap-2">
          {[
            { label: "Previous", Icon: ArrowLeft, onClick: () => emblaApi?.scrollPrev(), enabled: canPrev },
            { label: "Next", Icon: ArrowRight, onClick: () => emblaApi?.scrollNext(), enabled: canNext },
          ].map(({ label: name, Icon, onClick, enabled }) => (
            <button
              key={name}
              type="button"
              aria-label={name}
              onClick={onClick}
              disabled={!enabled}
              className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition-[background-color,opacity] duration-300 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <Icon className="size-4" />
            </button>
          ))}
        </div>
      </div>

      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 flex size-20 items-center justify-center rounded-full bg-white/90 text-xs font-medium uppercase tracking-[0.2em] text-black opacity-0 backdrop-blur-sm transition-opacity duration-300"
      >
        {dragText}
      </div>
    </section>
  );
};

export default TestimonialDragCarousel;
