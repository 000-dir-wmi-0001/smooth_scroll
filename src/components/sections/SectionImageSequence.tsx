import { useEffect, useRef } from "react";

type Props = {
  frameCount: number;
  frameSrc: (i: number) => string;
  active: boolean;
  frame: number;
};

const SectionImageSequence: React.FC<Props> = ({
  frameCount,
  frameSrc,
  active,
  frame,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastFrameRef = useRef<number>(-1);
  const readyRef = useRef<boolean>(false);

  /* ---------- Canvas setup (fullscreen) ---------- */
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const w = window.innerWidth;
    const h = window.innerHeight;

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = "100vw";
    canvas.style.height = "100vh";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  /* ---------- Draw a single frame ---------- */
  const drawFrame = (index: number) => {
    if (!readyRef.current) return;
    if (index === lastFrameRef.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    lastFrameRef.current = index;

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;

    // COVER behavior
    const scale = Math.max(w / img.width, h / img.height);
    const iw = img.width * scale;
    const ih = img.height * scale;

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih);
  };

  /* ---------- Preload frames when active ---------- */
  useEffect(() => {
    if (!active) return;

    readyRef.current = false;
    imagesRef.current = [];

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = frameSrc(i + 1);

      if (i === 0) {
        img.onload = () => {
          readyRef.current = true;
          resizeCanvas();
          drawFrame(0);
        };
      }

      imagesRef.current.push(img);
    }

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [active, frameCount, frameSrc]);

  // Initial frame draw
  useEffect(() => {
    if (active && readyRef.current) {
      drawFrame(frame);
    }
  }, [active, frame]);

  /* ---------- Draw frame when prop changes ---------- */
  useEffect(() => {
    if (!active || !readyRef.current) return;
    drawFrame(frame);
  }, [active, frame]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};

export default SectionImageSequence;



// import { useRef, useEffect } from "react";

// type Props = {
//   frameCount: number;
//   frameSrc: (i: number) => string;
//   active: boolean;
//   sectionRef: React.RefObject<HTMLElement>;
//   onFrameChange?: (frame: number) => void;
// };

// const SectionImageSequence: React.FC<Props> = ({
//   frameCount,
//   frameSrc,
//   active,
// }) => {
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);
//   const imagesRef = useRef<HTMLImageElement[]>([]);
//   const lastFrameRef = useRef<number>(-1);
//   const readyRef = useRef<boolean>(false);

//   /* ---------- Canvas setup ---------- */
//   const resizeCanvas = () => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     const dpr = Math.max(1, window.devicePixelRatio || 1);
//     const w = window.innerWidth;
//     const h = window.innerHeight;

//     canvas.width = Math.round(w * dpr);
//     canvas.height = Math.round(h * dpr);
//     canvas.style.width = "100vw";
//     canvas.style.height = "100vh";

//     ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//   };

//   /* ---------- Draw frame ---------- */
//   const drawFrame = (index: number) => {
//     if (!readyRef.current) return;
//     if (index === lastFrameRef.current) return;

//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     const img = imagesRef.current[index];
//     if (!img || !img.complete || img.naturalWidth === 0) return;

//     lastFrameRef.current = index;

//     const w = canvas.clientWidth;
//     const h = canvas.clientHeight;

//     const scale = Math.max(w / img.width, h / img.height);
//     const iw = img.width * scale;
//     const ih = img.height * scale;

//     ctx.clearRect(0, 0, w, h);
//     ctx.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih);
//   };

//   /* ---------- Preload frames (when section becomes active) ---------- */
//   useEffect(() => {
//     if (!active) return;

//     readyRef.current = false;
//     imagesRef.current = [];

//     for (let i = 0; i < frameCount; i++) {
//       const img = new Image();
//       img.src = frameSrc(i + 1);

//       if (i === 0) {
//         img.onload = () => {
//           readyRef.current = true;
//           resizeCanvas();
//           drawFrame(0);
//         };
//       }

//       imagesRef.current.push(img);
//     }

//     window.addEventListener("resize", resizeCanvas);
//     resizeCanvas();

//     return () => {
//       window.removeEventListener("resize", resizeCanvas);
//     };
//   }, [active, frameCount, frameSrc]);

//   /* ---------- Scroll → frame ---------- */
//   useEffect(() => {
//     if (!active) return;

//     const onScroll = () => {
//       if (!readyRef.current) return;

//       const maxScroll =
//         document.documentElement.scrollHeight - window.innerHeight;

//       const progress = Math.min(
//         Math.max(window.scrollY / maxScroll, 0),
//         1
//       );

//       const frame = Math.round(progress * (frameCount - 1));
//       drawFrame(frame);
//     };

//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, [active, frameCount]);

//   if (!active) return null;

//   return (
//     <canvas
//       ref={canvasRef}
//       className="fixed inset-0 z-0 pointer-events-none"
//     />
//   );
// };

// export default SectionImageSequence;

// import { useRef, useEffect } from "react";

// /* ================== CONFIG ================== */
// const FRAME_COUNT = 327; // ✅ exact frame count
// const frameSrc = (i: number) => `/frames/${i}.webp`;
// /* ============================================ */

// const SectionImageSequence: React.FC = () => {
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);
//   const imagesRef = useRef<HTMLImageElement[]>([]);
//   const lastFrameRef = useRef<number>(-1);
//   const readyRef = useRef<boolean>(false);

//   /* ---------- Canvas setup (FULLSCREEN) ---------- */
//   const resizeCanvas = () => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     const dpr = Math.max(1, window.devicePixelRatio || 1);
//     const w = window.innerWidth;
//     const h = window.innerHeight;

//     canvas.width = Math.round(w * dpr);
//     canvas.height = Math.round(h * dpr);
//     canvas.style.width = "100vw";
//     canvas.style.height = "100vh";

//     ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//   };

//   /* ---------- Draw frame (COVER) ---------- */
//   const drawFrame = (index: number) => {
//     if (!readyRef.current) return;
//     if (index === lastFrameRef.current) return;

//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     const img = imagesRef.current[index];
//     if (!img || !img.complete || img.naturalWidth === 0) return;

//     lastFrameRef.current = index;

//     const w = canvas.clientWidth;
//     const h = canvas.clientHeight;

//     const scale = Math.max(w / img.width, h / img.height);
//     const iw = img.width * scale;
//     const ih = img.height * scale;
//     const x = (w - iw) / 2;
//     const y = (h - ih) / 2;

//     ctx.clearRect(0, 0, w, h);
//     ctx.drawImage(img, x, y, iw, ih);
//   };

//   /* ---------- Preload frames ---------- */
//   useEffect(() => {
//     const images: HTMLImageElement[] = [];

//     for (let i = 0; i < FRAME_COUNT; i++) {
//       const img = new Image();
//       img.src = frameSrc(i + 1);

//       if (i === 0) {
//         img.onload = () => {
//           readyRef.current = true;
//           resizeCanvas();
//           drawFrame(0);
//         };
//       }

//       images.push(img);
//     }

//     imagesRef.current = images;

//     window.addEventListener("resize", resizeCanvas);
//     resizeCanvas();

//     return () => window.removeEventListener("resize", resizeCanvas);
//   }, []);

//   /* ---------- Global scroll → frame ---------- */
//   useEffect(() => {
//     const onScroll = () => {
//       if (!readyRef.current) return;

//       const maxScroll =
//         document.documentElement.scrollHeight - window.innerHeight;

//       const progress = Math.min(
//         Math.max(window.scrollY / maxScroll, 0),
//         1
//       );

//       const frame = Math.round(progress * (FRAME_COUNT - 1));
//       drawFrame(frame);
//     };

//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       className="fixed top-0 left-0 w-screen h-screen z-0 pointer-events-none"
//     />
//   );
// };

// export default SectionImageSequence;
