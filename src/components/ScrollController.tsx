import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Section = {
  id: string;
  frameCount: number;
  element: HTMLElement;
};

export const useScrollController = () => {
  const sectionsRef = useRef<Section[]>([]);
  const [sectionFrames, setSectionFrames] = useState<{[key: string]: number}>({});

  const registerSection = (id: string, frameCount: number, element: HTMLElement) => {
    if (!sectionsRef.current.find(s => s.id === id)) {
      sectionsRef.current.push({ id, frameCount, element });
      setSectionFrames(prev => ({ ...prev, [id]: 0 }));
    }
  };

  useEffect(() => {
    if (sectionsRef.current.length === 0) return;

    ScrollTrigger.getAll().forEach(trigger => trigger.kill());

    sectionsRef.current.forEach((section, index) => {
      // Pin section and animate frames
      ScrollTrigger.create({
        trigger: section.element,
        start: "top top",
        end: `+=${section.frameCount * 30}`,
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
        onUpdate: (self) => {
          const frame = Math.round(self.progress * (section.frameCount - 1));
          setSectionFrames(prev => ({ ...prev, [section.id]: frame }));
        },
        onEnter: () => {
          gsap.fromTo(section.element, 
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }
          );
        },
        onLeave: () => {
          gsap.to(section.element, {
            opacity: 0, scale: 1.05, duration: 0.5, ease: "power2.in"
          });
        },
        onEnterBack: () => {
          gsap.to(section.element, {
            opacity: 1, scale: 1, duration: 0.5, ease: "power2.out"
          });
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [sectionsRef.current.length]);

  return {
    registerSection,
    getSectionFrame: (id: string) => sectionFrames[id] || 0
  };
};