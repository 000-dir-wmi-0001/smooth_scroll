import { useEffect, useRef, useState } from "react";
import SectionImageSequence from "./sections/SectionImageSequence";

type Props = {
  id: string;
  title: string;
  framePath: (i: number) => string;
  frameCount: number;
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
  scrollController,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const sectionIndex = useRef<number>(-1);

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
      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-5xl font-bold mb-4">{title}</h1>
        <p className="text-xl">{getContent()}</p>

        <div className="mt-6 text-sm opacity-60">
          Frame {currentFrame} / {frameCount - 1}
        </div>
      </div>
    </section>
  );
};

export default ThemedSection;

