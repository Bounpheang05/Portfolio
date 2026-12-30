import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number };

const LINK_DIST = 140; // px: nodes closer than this get connected
const POINTER_DIST = 190; // px: nodes reach toward the cursor within this
const LINK_DIST_SQ = LINK_DIST * LINK_DIST;
const POINTER_DIST_SQ = POINTER_DIST * POINTER_DIST;
const MAX_NODES = 70;
const MAX_DPR = 1.5; // sharper than 1x, far cheaper than 2-3x on phones

/** "#3a4fd6" -> "58 79 214" (for rgb(... / alpha)) */
function hexToRgb(hex: string) {
  const m = hex.trim().replace("#", "");
  const full = m.length === 3 ? m.replace(/./g, "$&$&") : m;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return "58 79 214";
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

/**
 * Fixed full-screen drifting grid + network of nodes linked by faint lines,
 * tinted with the theme accent. `.tech-network` fades it behind the text
 * column. Pauses in hidden tabs; draws one still frame under
 * prefers-reduced-motion (and the grid stops via the CSS reduced-motion block).
 */
export default function TechBackground() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let raf = 0;
    let rgb = "58 79 214";
    // Phones: draw every other frame (~30fps). The drift is slow, so it looks the same.
    const lowPower = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
    let frame = 0;

    const readColor = () => {
      rgb = hexToRgb(
        getComputedStyle(document.documentElement).getPropertyValue("--color-accent")
      );
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(MAX_NODES, Math.round((w * h) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      }));
    };

    const step = () => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = w + 20;
        else if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        else if (n.y > h + 20) n.y = -20;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST_SQ) {
            const d = Math.sqrt(d2);
            ctx.strokeStyle = `rgb(${rgb} / ${(1 - d / LINK_DIST) * 0.22})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const px = a.x - pointer.x;
        const py = a.y - pointer.y;
        const dp2 = px * px + py * py;
        if (dp2 < POINTER_DIST_SQ) {
          const dp = Math.sqrt(dp2);
          ctx.strokeStyle = `rgb(${rgb} / ${(1 - dp / POINTER_DIST) * 0.45})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        ctx.fillStyle = `rgb(${rgb} / 0.5)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      frame++;
      if (!lowPower || frame % 2 === 0) {
        step();
        if (lowPower) step(); // keep the same drift speed at half the frames
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduceMotion.matches || document.hidden) draw();
      else raf = requestAnimationFrame(loop);
    };

    const onResize = () => {
      resize();
      start();
    };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    // Re-tint when the theme toggles
    const themeObserver = new MutationObserver(() => {
      readColor();
      if (reduceMotion.matches) draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    readColor();
    resize();
    start();

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", start);
    reduceMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", start);
      reduceMotion.removeEventListener("change", start);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none fixed inset-0 -z-20 overflow-hidden"
      >
        <div className="tech-grid-lines" />
      </div>
      <canvas
        ref={ref}
        aria-hidden="true"
        className="tech-network pointer-events-none fixed inset-0 -z-10 h-full w-full"
      />
    </>
  );
}
