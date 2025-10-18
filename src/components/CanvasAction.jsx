import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CanvasActions({ canvasRef }) {
  const buttonRef = useRef(null);

  useEffect(() => {
    gsap.from(buttonRef.current, {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: "power3.out",
      delay: 0.3,
    });
  }, []);

  const handleSave = () => {
    const canvas = canvasRef.current;
    const link = document.createElement("a");
    link.download = "colorplay-drawing.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div ref={buttonRef} className="flex justify-center gap-4 mt-6">
      <button
        onClick={handleSave}
        className="px-4 py-2 bg-green-500 text-white rounded-full shadow-md hover:scale-105 transition"
      >
        💾 Save Drawing
      </button>
      <button
        onClick={handleClear}
        className="px-4 py-2 bg-red-400 text-white rounded-full shadow-md hover:scale-105 transition"
      >
        🧼 Clear Canvas
      </button>
    </div>
  );
}