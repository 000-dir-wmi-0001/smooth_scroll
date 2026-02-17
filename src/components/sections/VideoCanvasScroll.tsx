import { useEffect, useRef } from "react";

const VideoCanvasScroll = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Canvas full screen
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Draw video frame into canvas
    const draw = () => {
      if (video.readyState >= 2) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      }
      requestAnimationFrame(draw);
    };

    // Scroll → video time
    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress = Math.min(
        Math.max(window.scrollY / maxScroll, 0),
        1
      );

      video.currentTime = video.duration * progress;
    };

    video.addEventListener("loadedmetadata", () => {
      draw();
      window.addEventListener("scroll", onScroll, { passive: true });
    });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      {/* Scroll space */}
      <div style={{ height: "300vh" }} />

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: -1,
        }}
      />

      {/* Hidden video */}
      <video
        ref={videoRef}
        src="/play.mp4"
        muted
        preload="auto"
        playsInline
        style={{ display: "none" }}
      />
    </>
  );
};

export default VideoCanvasScroll;