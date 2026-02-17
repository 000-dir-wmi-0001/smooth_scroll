import type { ReactNode, CSSProperties } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  scrollStyle?: CSSProperties;
  contentClassName?: string;
  showScrollbar?: boolean;
};

const ScrollableContent: React.FC<Props> = ({
  children,
  className = "",
  scrollStyle = {},
  contentClassName = "",
  showScrollbar = false,
}) => {
  const scrollbarClass = showScrollbar ? "" : "scrollbar-hide";

  return (
    <div
      className={`h-screen overflow-y-auto ${scrollbarClass} ${className}`}
      style={scrollStyle}
    >
      <div
        className={`min-h-screen flex flex-col justify-center space-y-6 py-20 ${contentClassName}`}
      >
        {children}
      </div>
    </div>
  );
};

export default ScrollableContent;
