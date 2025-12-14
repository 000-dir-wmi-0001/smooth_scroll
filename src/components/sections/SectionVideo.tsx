import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SPEED_FACTOR = 2; // 🔥 makes video move 2x faster than scroll

const SectionVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    // Safari / iOS requirements
    video.pause();
    video.muted = true;
    video.setAttribute("playsinline", "true");
    video.setAttribute("webkit-playsinline", "true");

    let st: ScrollTrigger | null = null;

    const setup = () => {
      const duration = video.duration;

      st = ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: () => `+=${window.innerHeight * 2}`,
        scrub: true,            // exact sync (no inertia)
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,

        onUpdate: (self) => {
          // 🔥 amplified scroll → time mapping
          const t = duration * self.progress * SPEED_FACTOR;

          // clamp so we never exceed video duration
          video.currentTime = Math.min(
            Math.max(t, 0),
            duration
          );
        },
      });
    };

    if (video.readyState >= 1) {
      setup();
    } else {
      video.addEventListener("loadedmetadata", setup);
    }

    return () => {
      video.removeEventListener("loadedmetadata", setup);
      st?.kill();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
    >
      <video
        ref={videoRef}
        src="/play.mp4"
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </section>
  );
};

export default SectionVideo;
