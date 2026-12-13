import { useEffect, useRef } from "react";

const FRAME_COUNT = 120;
const FRAME_DIR = "/Animate_face_movement_75e1c3a0-ezgif-split";
const DAMPING = 10;

function getFrameSrc(index: number): string {
  const num = String(index + 1).padStart(3, "0");
  return `${FRAME_DIR}/ezgif-frame-${num}.png`;
}

export function ScrollBackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let reducedMotion = reducedMotionQuery.matches;

    const frames: Array<HTMLImageElement | null> = new Array(FRAME_COUNT).fill(
      null
    );
    const loaded: boolean[] = new Array(FRAME_COUNT).fill(false);

    let width = 0;
    let height = 0;
    let targetFrame = 0;
    let currentFrame = 0;
    let lastRendered = -1;
    let needsRender = true;
    let rafId = 0;
    let lastTime = 0;
    let disposed = false;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      needsRender = true;
      scheduleTick();
    };
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    function computePageProgress(): number {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return 0;
      return Math.min(1, Math.max(0, window.scrollY / scrollable));
    }

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      targetFrame = computePageProgress() * (FRAME_COUNT - 1);
      render(currentFrame);
      lastRendered = currentFrame;
      needsRender = false;
      if (Math.abs(targetFrame - currentFrame) >= 0.0005) {
        scheduleTick();
      }
    }

    function findNearestLoaded(index: number): number {
      if (loaded[index]) return index;
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        if (index - offset >= 0 && loaded[index - offset]) {
          return index - offset;
        }
        if (index + offset < FRAME_COUNT && loaded[index + offset]) {
          return index + offset;
        }
      }
      return -1;
    }

    function drawImageFitted(img: HTMLImageElement, alpha: number) {
      if (!ctx) return;
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;
      const useCover = width / Math.max(1, height) >= 1.15;
      const scale = useCover
        ? Math.max(width / iw, height / ih)
        : Math.min(width / iw, height / ih);

      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (width - dw) * 0.5;
      const dy = (height - dh) * 0.5;

      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    function render(frameFloat: number) {
      if (!ctx) return;
      const indexA = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(frameFloat))
      );
      const indexB = Math.min(FRAME_COUNT - 1, indexA + 1);
      const frac = frameFloat - indexA;

      const readyA = findNearestLoaded(indexA);
      if (readyA === -1) return;

      ctx.globalAlpha = 1;
      ctx.fillStyle = "#010101";
      ctx.fillRect(0, 0, width, height);

      const frameA = frames[readyA];
      if (frameA) {
        drawImageFitted(frameA, 1);
      }

      const frameB = frames[indexB];
      if (
        !reducedMotion &&
        frac > 0.001 &&
        indexB !== indexA &&
        loaded[indexA] &&
        loaded[indexB] &&
        frameB
      ) {
        drawImageFitted(frameB, frac);
      }

      ctx.globalAlpha = 1;
    }

    function tick(now: number) {
      rafId = 0;
      if (disposed) return;

      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      if (reducedMotion) {
        currentFrame = targetFrame;
      } else {
        const factor = 1 - Math.exp(-DAMPING * dt);
        currentFrame += (targetFrame - currentFrame) * factor;
        if (Math.abs(targetFrame - currentFrame) < 0.0005) {
          currentFrame = targetFrame;
        }
      }

      if (needsRender || Math.abs(currentFrame - lastRendered) > 0.0001) {
        render(currentFrame);
        lastRendered = currentFrame;
        needsRender = false;
      }

      if (Math.abs(targetFrame - currentFrame) >= 0.0005) {
        scheduleTick();
      } else {
        lastTime = 0;
      }
    }

    function scheduleTick() {
      if (!rafId && !disposed) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function onScroll() {
      targetFrame = computePageProgress() * (FRAME_COUNT - 1);
      scheduleTick();
    }

    function loadFrame(index: number): Promise<void> {
      return new Promise((resolve) => {
        if (disposed) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.src = getFrameSrc(index);

        const finish = () => {
          if (disposed) {
            resolve();
            return;
          }
          frames[index] = img;
          loaded[index] = true;
          if (
            Math.abs(currentFrame - index) < 2 ||
            Math.abs(targetFrame - index) < 2 ||
            lastRendered === -1
          ) {
            needsRender = true;
            scheduleTick();
          }
          resolve();
        };

        img.onload = () => {
          if (typeof img.decode === "function") {
            img.decode().then(finish, finish);
          } else {
            finish();
          }
        };

        img.onerror = () => resolve();
      });
    }

    async function preloadAll() {
      await loadFrame(0);
      const concurrency = 8;
      let nextIndex = 1;

      async function worker() {
        while (!disposed && nextIndex < FRAME_COUNT) {
          const idx = nextIndex++;
          await loadFrame(idx);
        }
      }

      await Promise.all(Array.from({ length: concurrency }, worker));
    }

    const docResizeObserver = new ResizeObserver(() => {
      targetFrame = computePageProgress() * (FRAME_COUNT - 1);
      scheduleTick();
    });
    docResizeObserver.observe(document.documentElement);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    resize();
    onScroll();
    void preloadAll();

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      docResizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden bg-[#050507]"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="portrait-vignette-mask block h-full w-full opacity-[0.62] sm:opacity-[0.58]"
      />
      {/* Balanced dark scrim for legibility across all sections */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/45 via-[#050507]/35 to-[#050507]/70" />
      <div className="bg-subtle-grid absolute inset-0 opacity-35" />
    </div>
  );
}
