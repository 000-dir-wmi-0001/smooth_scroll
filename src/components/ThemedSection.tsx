  import { useEffect, useRef, useState } from "react";
  import { gsap } from "gsap";
  import { ScrollToPlugin } from "gsap/ScrollToPlugin";
  import SectionImageSequence from "./sections/SectionImageSequence";
import ScrollDrivenContent from "./ScrollDrivenContent";

  gsap.registerPlugin(ScrollToPlugin);

  type Props = {
    id: string;
    title: string;
    framePath: (i: number) => string;
    frameCount: number;
    children?: React.ReactNode;
    scrollController: {
      registerSection: (id: string, frameCount: number, element: HTMLElement) => void;
      getSectionFrame: (id: string) => number;
    };
  };

  const ThemedSection: React.FC<Props> = ({
    id,
    title,
    framePath,
    frameCount,
    children,
    scrollController,
  }) => {
    const ref = useRef<HTMLDivElement | null>(null);
    const [active, setActive] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      scrollController.registerSection(id, frameCount, el);
      setActive(true);
    }, [id, frameCount, scrollController]);

    const currentFrame = scrollController.getSectionFrame(id);

    /* ---- Frame-based content ---- */
    const getContent = () => {
      if (currentFrame < 50) return "Initializing experience…";
      if (currentFrame < 120) return "Loading environment data…";
      if (currentFrame < 200) return "Processing visual layers…";
      return "Experience ready";
    };

    const handleAutoPlay = () => {
      if (id !== "section-a" || isPlaying) return;
      
      setIsPlaying(true);
      
      const currentScrollY = window.scrollY;
      const scrollDistance = frameCount * 30;
      const targetScroll = currentScrollY + scrollDistance;
      const duration = frameCount / 45; // 45 FPS (frameCount frames in frameCount/45 seconds)
      
      gsap.to(window, {
        scrollTo: { y: targetScroll, autoKill: false },
        duration,
        ease: "none",
        onComplete: () => {
          setIsPlaying(false);
          console.log('Auto scroll complete');
        }
      });
    };

    return (
      <section
        ref={ref}
        data-section={id}
        className="relative h-screen w-full flex items-center justify-center"
      >
        {/* Background */}
        <SectionImageSequence
          active={active}
          frameCount={frameCount}
          frameSrc={framePath}
          frame={currentFrame}
        />

        {/* Foreground */}
        <div className="relative z-10 text-white px-6">
          {children ? (
            <ScrollDrivenContent direction="both" axis="horizontal" ref={ref}>
              {children}
            </ScrollDrivenContent>
          ) : (
            <div className="text-center">
              <h1 className="text-5xl font-bold mb-4">{title}</h1>
              <p className="text-xl">{getContent()}</p>

              {id === "section-a" && !isPlaying && (
                <button
                  onClick={handleAutoPlay}
                  className="mt-4 px-6 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white hover:bg-white/30 transition-all duration-300 flex items-center gap-2 mx-auto"
                >
                  <span className="text-2xl">▶</span>
                  Auto Play
                </button>
              )}

              <div className="mt-6 text-sm opacity-60">
                Frame {currentFrame} / {frameCount - 1}
              </div>
            </div>
          )}
        </div>
      </section>
    );
  };

  export default ThemedSection;

