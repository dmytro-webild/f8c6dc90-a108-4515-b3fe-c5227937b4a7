import { useEffect, useRef } from "react";
import MarkerText from "@/components/kit/MarkerText";
import { useSiteForm } from "@/components/kit/submitForm";

type ContactSpotlightRoomProps = {
  label: string;
  title: string;
  description: string;
  email: string;
  cta: { text: string; href: string };
  roomSrc: string;
  roomAlt: string;
};

const SPOT_FLOOR = 0.3;
const SPOT_STOPS = [0, 0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.7, 1];
const SPOT_FOLLOW = 0.16;
const spotFactor = (t: number) => SPOT_FLOOR + (1 - SPOT_FLOOR) * Math.pow(1 - Math.min(1, t), 4);

const ContactSpotlightRoom = ({ label, title, description, email, roomSrc, roomAlt }: ContactSpotlightRoomProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const form = useSiteForm();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !ctx) return;

    const room = new Image();
    room.decoding = "async";
    let dirty = true;
    room.onload = () => (dirty = true);
    room.src = roomSrc;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let spotOn = finePointer.matches;
    const onPointerType = () => {
      spotOn = finePointer.matches;
      dirty = true;
    };
    finePointer.addEventListener("change", onPointerType);

    let width = 1;
    let height = 1;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      width = section.clientWidth;
      height = section.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty = true;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(section);

    const spot = { x: NaN, y: NaN };
    const aim = { x: NaN, y: NaN };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !visible) return;
      const r = section.getBoundingClientRect();
      aim.x = e.clientX - r.left;
      aim.y = e.clientY - r.top;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = false;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(section);

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const ratio = Math.min(3, (now - last) / (1000 / 60));
      last = now;
      if (!visible) return;

      if (Number.isNaN(spot.x)) {
        spot.x = width / 2;
        spot.y = height / 2;
      }
      if (!Number.isNaN(aim.x)) {
        const k = 1 - Math.pow(1 - SPOT_FOLLOW, ratio);
        const dx = (aim.x - spot.x) * k;
        const dy = (aim.y - spot.y) * k;
        spot.x += dx;
        spot.y += dy;
        if (spotOn && Math.abs(dx) + Math.abs(dy) > 0.01) dirty = true;
      }
      if (!dirty) return;
      dirty = false;

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, width, height);
      if (room.complete && room.naturalWidth > 0) {
        const s = Math.max(width / room.naturalWidth, height / room.naturalHeight);
        const w = room.naturalWidth * s;
        const h = room.naturalHeight * s;
        ctx.drawImage(room, (width - w) / 2, (height - h) / 2, w, h);
      }

      if (spotOn) {
        const reach = height;
        const shade = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, reach);
        const glint = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, reach);
        for (const t of SPOT_STOPS) {
          const v = Math.round(255 * spotFactor(t));
          shade.addColorStop(t, `rgb(${v},${v},${v})`);
          glint.addColorStop(t, `rgba(255,255,255,${(0.045 * Math.pow(1 - t, 2)).toFixed(4)})`);
        }
        ctx.globalCompositeOperation = "multiply";
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = glint;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "source-over";
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      finePointer.removeEventListener("change", onPointerType);
      ro.disconnect();
      io.disconnect();
    };
  }, [roomSrc]);

  return (
    <section ref={sectionRef} className="relative min-h-[50rem] py-24 w-full overflow-hidden bg-black text-white" aria-label={label}>
      <canvas ref={canvasRef} role="img" aria-label={roomAlt} className="absolute inset-0 size-full" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-black/80 to-transparent" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-accent font-mono font-semibold">{label}</p>
        <MarkerText as="h2" className="text-platinum font-(family-name:--font-heading) text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-tight">
          {title}
        </MarkerText>
        <p className="max-w-xl text-base text-white/80 md:text-lg">{description}</p>

        {/* Strategy Call Contact Form Card */}
        <div className="mt-4 w-full max-w-xl rounded-2xl border border-white/15 bg-black/60 p-6 md:p-8 backdrop-blur-xl text-left shadow-2xl">
          {form.sent ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent text-white font-bold text-xl mb-4">
                ✓
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Strategy Call Requested!</h3>
              <p className="text-sm text-white/70">
                Thank you for reaching out to Solid Rock Design. We have received your details and will get back to you within 24 hours to confirm your free strategy session.
              </p>
            </div>
          ) : (
            <form onSubmit={form.onSubmit} className="flex flex-col gap-4">
              {form.honeypot}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    className="w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-white/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    className="w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-white/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-company" className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1.5">
                    Company / Website
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    placeholder="Company Name"
                    className="w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-white/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
                <div>
                  <label htmlFor="contact-service" className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1.5">
                    Primary Goal
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    className="w-full rounded-lg border border-white/20 bg-zinc-900 px-3.5 py-2.5 text-sm text-white focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  >
                    <option value="Custom Web Design">Custom Web Design</option>
                    <option value="AI Workflow Automation">AI Workflow Automation</option>
                    <option value="Conversion Optimization">Conversion Optimization</option>
                    <option value="Brand Identity">Brand Identity</option>
                    <option value="Full Digital Transformation">Full Growth Package</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-1.5">
                  Project Overview & Goals
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  placeholder="Tell us about your project, timeline, and targets..."
                  className="w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-white/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              {form.failed && (
                <p className="text-xs text-red-400 mt-1">
                  {form.error || "Something went wrong. Please check your information and try again."}
                </p>
              )}

              <button
                type="submit"
                disabled={form.sending}
                className="mt-2 w-full rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-accent/90 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
              >
                {form.sending ? "Submitting Request..." : "Claim Free Strategy Call →"}
              </button>

              <div className="mt-2 flex items-center justify-between text-xs text-white/50">
                <span>Direct email: <a href={`mailto:${email}`} className="text-white underline hover:text-accent">{email}</a></span>
                <span>Nevada LLC &bull; 100% Confidential</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactSpotlightRoom;
