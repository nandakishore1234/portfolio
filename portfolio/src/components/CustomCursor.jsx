import { useEffect, useState } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, select, label, [role='button'], summary, [onclick]";

function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer) return;

    document.documentElement.classList.add("custom-cursor-active");

    const handleMove = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
      setIsVisible(true);

      const target = event.target;
      if (!(target instanceof Element)) {
        setIsHovering(false);
        return;
      }

      setIsHovering(!!target.closest(INTERACTIVE_SELECTOR));
    };

    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, []);

  return (
    <div
      className={`custom-cursor ${isVisible ? "custom-cursor-visible" : ""} ${
        isHovering ? "custom-cursor-hover" : ""
      }`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
      aria-hidden="true"
    >
      <span className="custom-cursor-ring custom-cursor-ring-outer" />
      <span className="custom-cursor-ring custom-cursor-ring-inner" />
      <span className="custom-cursor-dot" />
    </div>
  );
}

export default CustomCursor;
