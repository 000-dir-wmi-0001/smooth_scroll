import { useEffect, useRef } from "react";
import gsap from "gsap";

type Axis = "vertical" | "horizontal";
type Direction = "forward" | "backward" | "both";

type Props = {
  children: React.ReactNode;
  axis?: Axis;
  direction?: Direction;
  distance?: number;
  duration?: number;
  ref?: React.RefObject<HTMLDivElement | null>;
};

const ScrollDrivenContent: React.FC<Props> = ({
  children,
  axis = "vertical",
  direction = "both",
  distance = 0,
  duration = 0.6,
  ref
}) => {
  // const ref = useRef<HTMLDivElement | null>(null);
  const lastPos = useRef<number>(
    axis === "vertical" ? window.scrollY : window.scrollX
  );

  useEffect(() => {
    if (!ref || !ref.current) return;
    const el = ref.current;

    let animating = false;

    const onScroll = () => {
      if (animating) return;

      const currentPos =
        axis === "vertical" ? window.scrollY : window.scrollX;

      const delta = currentPos - lastPos.current;
      lastPos.current = currentPos;

      if (delta === 0) return;

      const isForward = delta > 0;
      const isBackward = delta < 0;

      if (
        (direction === "forward" && !isForward) ||
        (direction === "backward" && !isBackward)
      ) {
        return;
      }

      animating = true;

      const fromVars =
        axis === "vertical"
          ? { y: isForward ? distance : -distance, opacity: 0 }
          : { x: isForward ? distance : -distance, opacity: 0 };

      const toVars =
        axis === "vertical"
          ? { y: 0, opacity: 1 }
          : { x: 0, opacity: 1 };

      gsap.fromTo(el, fromVars, {
        ...toVars,
        duration,
        ease: "power3.out",
        onComplete: () => {
          animating = false;
        },
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [axis, direction, distance, duration]);

  return (
    <div ref={ref} className="will-change-transform grid grid-cols-2 gap-4">
      {children}
    </div>
  );
};

export default ScrollDrivenContent;
