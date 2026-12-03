import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import * as THREE from "three";
import { frameBudget } from "@/components/kit/frameBudget";
import MarkerText from "@/components/kit/MarkerText";
import { BEAD_FRAGMENT, BEAD_VERTEX, BeadCloud, StirField } from "@/components/kit/beadCloud";

type ServiceIcon = "browser" | "code" | "nib" | "bag" | "growth";

type Service = { title: string; description: string; tags: string[]; icon: ServiceIcon };

type ServicesParticleBentoProps = {
  label: string;
  title: string;
  description: string;
  items: Service[];
};

const ease = [0.22, 1, 0.36, 1] as const;
const SPANS = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2"];

const DRAW: Record<ServiceIcon, (ctx: CanvasRenderingContext2D) => void> = {
  browser: (ctx) => {
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.roundRect(56, 96, 400, 320, 40);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(56, 168);
    ctx.lineTo(456, 168);
    ctx.stroke();
    [108, 148, 188].forEach((x) => {
      ctx.beginPath();
      ctx.arc(x, 132, 12, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.beginPath();
    ctx.roundRect(104, 212, 150, 160, 18);
    ctx.roundRect(282, 212, 126, 66, 16);
    ctx.roundRect(282, 300, 126, 72, 16);
    ctx.fill();
  },
  code: (ctx) => {
    ctx.lineWidth = 40;
    ctx.beginPath();
    ctx.moveTo(186, 140);
    ctx.lineTo(82, 256);
    ctx.lineTo(186, 372);
    ctx.moveTo(326, 140);
    ctx.lineTo(430, 256);
    ctx.lineTo(326, 372);
    ctx.moveTo(292, 104);
    ctx.lineTo(220, 408);
    ctx.stroke();
  },
  nib: (ctx) => {
    ctx.beginPath();
    ctx.moveTo(256, 58);
    ctx.lineTo(392, 258);
    ctx.quadraticCurveTo(330, 370, 256, 456);
    ctx.quadraticCurveTo(182, 370, 120, 258);
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(256, 250, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(256, 280);
    ctx.lineTo(256, 460);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
  },
  bag: (ctx) => {
    ctx.beginPath();
    ctx.roundRect(104, 188, 304, 268, 34);
    ctx.fill();
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.arc(256, 196, 84, Math.PI, 0);
    ctx.stroke();
  },
  growth: (ctx) => {
    ctx.beginPath();
    ctx.roundRect(84, 334, 76, 112, 12);
    ctx.roundRect(190, 276, 76, 170, 12);
    ctx.roundRect(296, 206, 76, 240, 12);
    ctx.fill();
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.moveTo(84, 250);
    ctx.lineTo(210, 160);
    ctx.lineTo(290, 206);
    ctx.lineTo(414, 92);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(448, 62);
    ctx.lineTo(446, 152);
    ctx.lineTo(360, 66);
    ctx.closePath();
    ctx.fill();
  },
};

function makeIconGeometry(icon: ServiceIcon, count: number, width: number) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  const paint = () => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#fff";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    DRAW[icon](ctx);
  };
  paint();
  const mask = ctx.getImageData(0, 0, size, size).data;
  ctx.filter = "blur(14px)";
  paint();
  ctx.filter = "none";
  const height = ctx.getImageData(0, 0, size, size).data;

  const filled: number[] = [];
  for (let i = 0; i < size * size; i++) if (mask[i * 4] > 128) filled.push(i);

  const positions = new Float32Array(count * 3);
  const scatter = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  const scale = width / size;
  for (let i = 0; i < count; i++) {
    const px = filled[Math.floor(Math.random() * filled.length)];
    const x = (px % size) + Math.random() - 0.5;
    const y = Math.floor(px / size) + Math.random() - 0.5;
    const h = height[px * 4] / 255;
    positions[i * 3] = (x - size / 2) * scale;
    positions[i * 3 + 1] = (size / 2 - y) * scale;
    positions[i * 3 + 2] = (Math.random() * 2 - 1) * Math.sqrt(h) * width * 0.08;
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * width * 0.9;
    scatter[i * 3] = Math.cos(a) * r;
    scatter[i * 3 + 1] = Math.sin(a) * r * 0.7;
    scatter[i * 3 + 2] = (Math.random() - 0.5) * width;
    randoms[i] = Math.random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
  geometry.computeBoundingSphere();
  return geometry;
}


const ServicesParticleBento = ({ label, title, description, items }: ServicesParticleBentoProps) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const host = hostRef.current;
    const grid = gridRef.current;
    if (!host || !grid) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    const budget = frameBudget();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dpr = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    renderer.setScissorTest(true);

    const isMobile = window.innerWidth < 768;
    const ICON_W = 3.1;
    const makeIcon = (item: Service) => {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      camera.position.z = 6.5;
      const geometry = makeIconGeometry(item.icon, isMobile ? 3200 : 5200, ICON_W);
      const home = (geometry.attributes.position.array as Float32Array).slice();
      const cloud = new BeadCloud(home, geometry.attributes.aScatter.array as Float32Array, geometry.attributes.aRandom.array as Float32Array, 3);
      const depth = new Float32Array(cloud.count);
      for (let k = 0; k < cloud.count; k++) depth[k] = home[k * 3 + 2];
      geometry.setAttribute("aDepth", new THREE.BufferAttribute(depth, 1));
      const positions = new THREE.BufferAttribute(cloud.pos, 3);
      positions.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute("position", positions);
      const material = new THREE.ShaderMaterial({
        vertexShader: BEAD_VERTEX,
        fragmentShader: BEAD_FRAGMENT,
        uniforms: {
          uSize: { value: 0.038 },
          uScale: { value: 1 },
          uForm: { value: 0 },
          uDepthTone: { value: 1.2 },
          uTime: { value: 0 },
          uDrift: { value: reduce ? 0 : 0.01 },
          uAlpha: { value: 1 },
        },
        transparent: true,
      });
      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      const group = new THREE.Group();
      group.add(points);
      scene.add(group);
      return {
        scene,
        camera,
        geometry,
        material,
        points,
        group,
        cloud,
        positions,
        field: new StirField(),
        ndc: new THREE.Vector2(9, 9),
        inside: false,
        seenAt: -1,
      };
    };
    const icons: ReturnType<typeof makeIcon>[] = [];
    let buildTimer = 0;
    const build = (i: number) => {
      icons[i] = makeIcon(items[i]);
      if (i + 1 < items.length) buildTimer = window.setTimeout(() => build(i + 1), 0);
    };
    if (items.length) buildTimer = window.setTimeout(() => build(0), 0);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio, 1.75) * budget.scale();
      renderer.setPixelRatio(dpr);
      renderer.setSize(grid.clientWidth, grid.clientHeight, false);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(grid);

    const listeners: Array<() => void> = [];
    slotRefs.current.forEach((slot, i) => {
      const card = slot?.closest("li");
      if (!slot || !card) return;
      const move = (e: PointerEvent) => {
        const icon = icons[i];
        if (!icon) return;
        const r = slot.getBoundingClientRect();
        icon.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        icon.inside = true;
      };
      const leave = () => {
        const icon = icons[i];
        if (!icon) return;
        icon.inside = false;
        icon.ndc.set(9, 9);
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      listeners.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "0px 0px 60% 0px" });
    io.observe(grid);

    let lost = false;
    let lastDrawn = -1;
    const canvasEl = renderer.domElement;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
      lastDrawn = -1;
    };
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || lost || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      const g = grid.getBoundingClientRect();
      const vh = window.innerHeight;

      icons.forEach((icon, i) => {
        const slot = slotRefs.current[i];
        if (!slot) return;
        const r = slot.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh * 1.6 || r.width === 0) return;
        const onScreen = r.top < vh;

        if (icon.seenAt < 0) icon.seenAt = now;
        const u = icon.material.uniforms;
        const form = reduce ? 1 : Math.min(1, (now - icon.seenAt) / 700);
        u.uForm.value = form;

        icon.camera.aspect = r.width / r.height;
        icon.camera.position.z = Math.max(6.5, 6.5 / Math.min(1, icon.camera.aspect * 1.1));
        icon.camera.updateProjectionMatrix();
        icon.camera.updateMatrixWorld();
        u.uScale.value = (r.height * dpr) / (2 * Math.tan(THREE.MathUtils.degToRad(icon.camera.fov / 2)));

        if (!reduce) icon.group.rotation.set(Math.sin(now / 2300 + i) * 0.08, Math.sin(now / 2900 + i * 1.7) * 0.22, 0);
        icon.group.updateMatrixWorld(true);

        icon.field.update(dt, icon.inside && form > 0.6 ? { u: (icon.ndc.x + 1) / 2, v: (icon.ndc.y + 1) / 2 } : null, icon.camera.aspect);
        const viewH = 2 * icon.camera.position.z * Math.tan(THREE.MathUtils.degToRad(icon.camera.fov / 2));
        u.uTime.value = now / 1000;
        if (icon.cloud.step(dt, now, icon.field, icon.points, icon.camera, { x: viewH * icon.camera.aspect, y: viewH }, form)) {
          icon.positions.needsUpdate = true;
        }

        if (!onScreen) return;

        const x = r.left - g.left;
        const y = g.bottom - r.bottom;
        renderer.setViewport(x, y, r.width, r.height);
        renderer.setScissor(x, y, r.width, r.height);
        renderer.render(icon.scene, icon.camera);
      });
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(buildTimer);
      listeners.forEach((off) => off());
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      icons.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [items]);

  return (
    <section aria-label={label} className="relative bg-black px-6 py-28 text-white md:px-12 md:py-40">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 md:gap-20">
        <div className="flex flex-col gap-6 md:max-w-3xl">
          <p className="text-xs uppercase tracking-[0.25em] text-white/50">{label}</p>
          <MarkerText as="h2" className="text-platinum font-(family-name:--font-heading) text-[clamp(3rem,7vw,7rem)] leading-[0.9] tracking-tight">
            {title}
          </MarkerText>
          <p className="max-w-xl text-base text-white/60 md:text-lg">{description}</p>
        </div>

        <div ref={gridRef} className="relative">
          <div ref={hostRef} className="pointer-events-none absolute inset-0 z-10" />

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-6">
            {items.map((item, i) => (
              <motion.li
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.9, ease, delay: (i % 3) * 0.08 }}
                className={
                  "group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors duration-500 hover:border-white/25 hover:bg-white/[0.05] " +
                  SPANS[i % SPANS.length]
                }
              >
                <div
                  ref={(el) => {
                    slotRefs.current[i] = el;
                  }}
                  className={"relative w-full " + (i === 0 ? "aspect-[16/8]" : "aspect-[16/11]")}
                >
                  <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.08)_1px,transparent_1.5px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6 pt-0 md:p-8 md:pt-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-(family-name:--font-heading) text-[clamp(2rem,3vw,2.75rem)] leading-[0.95] tracking-tight">{item.title}</h3>
                    <p className="font-mono text-xs tracking-[0.2em] text-white/40">{String(i + 1).padStart(2, "0")}</p>
                  </div>
                  <p className="max-w-md text-sm text-white/60 md:text-base">{item.description}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    {item.tags.map((tag) => (
                      <p key={tag} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">
                        {tag}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ServicesParticleBento;
