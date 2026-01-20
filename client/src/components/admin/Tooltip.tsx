import React, { useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom";

interface TooltipProps {
  text: string;
  position?: "top" | "bottom" | "left" | "right";
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, position = "top", children }) => {
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const ref = useRef<HTMLDivElement>(null);

  const positionOffset = {
    top: { top: -8, left: 0, tx: "-50%", ty: "-100%" },
    bottom: { top: 8, left: 0, tx: "-50%", ty: "0%" },
    left: { top: 0, left: -8, tx: "-100%", ty: "-50%" },
    right: { top: 0, left: 8, tx: "0%", ty: "-50%" },
  };

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setCoords({ top: rect.top + window.scrollY, left: rect.left + window.scrollX });
    }
  }, [visible]);

  const pos = positionOffset[position];

  return (
    <>
      <div
        ref={ref}
        className="inline-flex items-center"
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
      >
        {children}
      </div>

      {visible &&
        ReactDOM.createPortal(
          <div
            className="fixed z-[9999] pointer-events-none"
            style={{
              top: coords.top + pos.top,
              left: coords.left + pos.left,
              transform: `translate(${pos.tx}, ${pos.ty})`,
            }}
          >
            <div
              className="px-2 py-1 text-xs font-medium rounded-lg
              bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900
              shadow-lg whitespace-nowrap"
            >
              {text}
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default Tooltip;
