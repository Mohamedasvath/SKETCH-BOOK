import {
  FaPaintBrush,
  FaEraser,
  FaUndo,
  FaSave,
  FaShapes,
  FaMagic,
  FaImage,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { toast } from "react-toastify";

// ✅ Template Image List
export const cartoonTemplates = [
  { id: "cat1", name: "Happy Cat", url: "/templates/image1.jpg" },
  { id: "elephant1", name: "Cute Elephant", url: "/templates/image2.jpg" },
  { id: "rocket1", name: "Rocket", url: "/templates/image4.jpg" },
  { id: "flower1", name: "Smiling Flower", url: "/templates/image5.jpg" },
  { id: "fish1", name: "Funny Fish", url: "/templates/image6.jpg" },
  { id: "butterfly1", name: "Cute Butterfly", url: "/templates/image7.jpg" },
  { id: "car1", name: "Cartoon Car", url: "/templates/image9.jpg" },
];

// ✅ KidsToolbar Component
export default function KidsToolbar({
  setColor = () => {},
  setBrushSize = () => {},
  isErasing = false,
  setIsErasing = () => {},
  clearCanvas = () => {},
  saveCanvas = () => {},
  setToolType = () => {},
  setSelectedShape = () => {},
  setTemplateImage = () => {},
  setRainbowMode = () => {},
}) {
  const [activeTool, setActiveTool] = useState("paint");
  const audioRef = useRef(new Audio("/sounds/pop.mp3"));

  // ✅ Full Color Palette (36 colors)
  const paintColors = [
    "#000000", "#333333", "#666666", "#999999", "#cccccc", "#ffffff",
    "#ff595e", "#ff8fa3", "#ffca3a", "#ffd166", "#8ac926", "#06d6a0",
    "#1982c4", "#3a86ff", "#8338ec", "#6a4c93", "#b5179e", "#ff006e",
    "#ef476f", "#f72585", "#7209b7", "#560bad", "#4361ee", "#4cc9f0",
    "#90be6d", "#f9c74f", "#f9844a", "#f3722c", "#d00000", "#9d0208",
    "#ffb703", "#fb8500", "#06d6a0", "#118ab2", "#073b4c", "#ff1493",
  ];

  const shapes = ["circle", "square", "triangle", "star"];

  const playSound = () => {
    try {
      const sound = audioRef.current.cloneNode();
      sound.volume = 0.3;
      sound.play();
    } catch (err) {
      console.warn("Sound failed to play", err);
    }
  };

  const handleToolClick = (tool) => {
    setActiveTool(tool);
    playSound();

    if (tool === "erase") {
      setIsErasing(true);
      toast.info("🧽 Eraser Activated!");
    } else {
      setIsErasing(false);
      setToolType(tool);
      setRainbowMode(tool === "rainbow");
      toast.info(`🖌️ ${tool.charAt(0).toUpperCase() + tool.slice(1)} Tool Selected`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full flex flex-col items-center gap-4 p-3 sm:p-4 bg-yellow-50 rounded-2xl shadow-xl border-4 border-white overflow-y-auto max-h-[90vh]"
    >
      {/* 🎨 TOOL BUTTONS */}
      <div className="flex flex-wrap justify-center gap-2 w-full">
        {[
          { name: "paint", icon: <FaPaintBrush />, label: "Paint", color: "bg-blue-500" },
          { name: "erase", icon: <FaEraser />, label: "Erase", color: "bg-yellow-500" },
          { name: "shapes", icon: <FaShapes />, label: "Shapes", color: "bg-purple-500" },
          { name: "rainbow", icon: <FaMagic />, label: "Rainbow", color: "bg-pink-500" },
          { name: "template", icon: <FaImage />, label: "Template", color: "bg-orange-500" },
        ].map((tool) => (
          <motion.button
            key={tool.name}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleToolClick(tool.name)}
            className={`flex items-center gap-2 px-3 py-2 rounded-full text-white font-bold shadow-md ${tool.color} ${
              activeTool === tool.name ? "ring-4 ring-white scale-105" : ""
            }`}
          >
            {tool.icon} <span className="text-sm">{tool.label}</span>
          </motion.button>
        ))}
      </div>

      {/* 🎨 COLOR PALETTE */}
      {activeTool === "paint" && (
        <div className="grid grid-cols-6 sm:grid-cols-8 gap-2 max-h-[250px] overflow-y-auto w-full p-2 bg-white/60 rounded-xl shadow-inner">
          {paintColors.map((c) => (
            <motion.button
              key={c}
              whileTap={{ scale: 1.2 }}
              onClick={() => {
                setColor(c);
                playSound();
              }}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white shadow-md hover:scale-110"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      )}

      {/* 🟡 SHAPES */}
      {activeTool === "shapes" && (
        <div className="flex flex-wrap justify-center gap-2 w-full">
          {shapes.map((shape) => (
            <motion.button
              key={shape}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedShape(shape);
                playSound();
                toast.success(`${shape.toUpperCase()} Selected!`);
              }}
              className="px-3 py-1 rounded-full bg-purple-300 text-purple-900 font-bold shadow-md hover:bg-purple-400"
            >
              {shape}
            </motion.button>
          ))}
        </div>
      )}

      {/* 🖼️ TEMPLATE GALLERY */}
      {activeTool === "template" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[250px] overflow-y-auto w-full">
          {cartoonTemplates.map((template) => (
            <motion.button
              key={template.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedShape(null);
                setToolType("template");
                setTemplateImage(template.url);
                playSound();
                toast.success(`${template.name} Loaded!`);
              }}
              className="rounded-xl overflow-hidden shadow-md border-2 border-white hover:scale-105 transition"
            >
              <img src={template.url} alt={template.name} className="w-full h-auto" />
              <div className="text-center text-xs font-bold bg-white text-purple-700 py-1">
                {template.name}
              </div>
            </motion.button>
          ))}
        </div>
      )}

      {/* 🖌️ BRUSH SIZE */}
      <div className="flex flex-col items-center gap-1 bg-white/80 p-2 rounded-xl shadow-inner w-full">
        <span className="text-sm font-bold text-purple-700">Brush Size</span>
        <input
          type="range"
          min="2"
          max="40"
          onChange={(e) => setBrushSize(Number(e.target.value))}
          className="w-full accent-pink-500"
        />
      </div>

      {/* 🧹 CLEAR */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          clearCanvas();
          playSound();
        }}
        className="flex items-center gap-2 justify-center px-3 py-2 rounded-full bg-red-500 text-white font-bold shadow-md w-full hover:bg-red-600"
      >
        <FaUndo /> <span>Clear</span>
      </motion.button>

      {/* 💾 SAVE */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          saveCanvas();
          playSound();
        }}
        className="flex items-center gap-2 justify-center px-3 py-2 rounded-full bg-green-500 text-white font-bold shadow-md w-full hover:bg-green-600"
      >
        <FaSave /> <span>Save</span>
      </motion.button>
    </motion.div>
  );
}
