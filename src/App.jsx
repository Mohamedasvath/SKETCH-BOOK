import { useRef, useState, useEffect } from "react";
import SketchCanvas from "./components/sketchCanvas";
import KidsToolbar from "./components/KidsToolbar";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const canvasRef = useRef(null);
  const [selectedColor, setSelectedColor] = useState("#1982c4");
  const [brushSize, setBrushSize] = useState(5);
  const [isErasing, setIsErasing] = useState(false);
  const [toolType, setToolType] = useState("paint");
  const [selectedShape, setSelectedShape] = useState(null);
  const [templateImage, setTemplateImage] = useState(null); // ✅ New state for template image
  const [rainbowMode, setRainbowMode] = useState(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    toast.warn("Canvas cleared!");
    setTemplateImage(null); // clear template as well
  };

  const saveCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "colorplay-drawing.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    toast.success("Drawing saved!");
  };

  // Resize canvas on mount
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
  }, []);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-blue-100 to-purple-100 p-2 sm:p-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-extrabold text-center mb-4 sm:mb-6 text-purple-700"
        >
          🎨 Sketch Book
        </motion.h1>

        <div className="flex flex-row gap-2 sm:gap-6 max-w-full h-[calc(100vh-140px)] overflow-hidden">
          {/* Toolbar */}
          <div className="w-28 sm:w-64 overflow-y-auto">
            <KidsToolbar
              setColor={setSelectedColor}
              setBrushSize={setBrushSize}
              isErasing={isErasing}
              setIsErasing={setIsErasing}
              clearCanvas={clearCanvas}
              saveCanvas={saveCanvas}
              setToolType={setToolType}
              setSelectedShape={setSelectedShape}
              setTemplateImage={setTemplateImage} // ✅ added
              setRainbowMode={setRainbowMode} // ✅ added
            />
          </div>

          {/* Canvas */}
          <div className="flex-1 overflow-hidden">
            <SketchCanvas
              ref={canvasRef}
              selectedColor={selectedColor}
              brushSize={brushSize}
              isErasing={isErasing}
              toolType={toolType}
              selectedShape={selectedShape}
              templateImage={templateImage} // ✅ pass to canvas
              rainbowMode={rainbowMode}
            />
          </div>
        </div>
      </div>

      {/* Toast notifications */}
      <ToastContainer position="top-center" autoClose={2000} />

      {/* Footer */}
      <footer className="bg-yellow-200 border-t-4 border-white mt-4 py-4 px-6 text-purple-700 shadow-inner">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-sm font-semibold">
          <span>
            🎨 <span className="text-pink-600">ColorPlay Sketch Book</span> v1.0
          </span>
          <span>❤️ Crafted with care by Mohamed Asvath</span>
          <span className="text-xs text-purple-500">© 2025 All rights reserved</span>
        </div>
      </footer>
    </>
  );
}

export default App;
