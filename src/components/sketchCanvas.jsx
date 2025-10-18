import { useEffect, useState, forwardRef } from "react";

const SketchCanvas = forwardRef(
  (
    { selectedColor, brushSize, isErasing, toolType, selectedShape, templateImage, rainbowMode },
    canvasRef
  ) => {
    const [isDrawing, setIsDrawing] = useState(false);
    const [startX, setStartX] = useState(0);
    const [startY, setStartY] = useState(0);
    const [templateImgObj, setTemplateImgObj] = useState(null);

    // Load template image once
    useEffect(() => {
      if (!templateImage) return;
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = templateImage;
      img.onload = () => {
        setTemplateImgObj(img);
      };
    }, [templateImage]);

    // Handle canvas resizing
    useEffect(() => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      const resizeCanvas = () => {
        const prevWidth = canvas.width;
        const prevHeight = canvas.height;

        // Save existing canvas
        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = prevWidth;
        tempCanvas.height = prevHeight;
        tempCanvas.getContext("2d").drawImage(canvas, 0, 0);

        // Resize
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        // Restore old canvas content
        ctx.drawImage(tempCanvas, 0, 0, canvas.width, canvas.height);

        // Redraw template on top if exists
        if (templateImgObj) {
          ctx.globalCompositeOperation = "destination-over"; // Draw behind existing content
          ctx.drawImage(templateImgObj, 0, 0, canvas.width, canvas.height);
          ctx.globalCompositeOperation = "source-over";
        }
      };

      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);
      return () => window.removeEventListener("resize", resizeCanvas);
    }, [templateImgObj]);

    const getCoords = (e) => {
      const canvas = canvasRef.current;
      const rect = canvas.getBoundingClientRect();
      if (e.touches) {
        return {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top,
        };
      } else {
        return {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        };
      }
    };

    const startDrawing = (e) => {
      const { x, y } = getCoords(e);
      if (toolType === "shapes") {
        setStartX(x);
        setStartY(y);
        setIsDrawing(true);
        return;
      }

      const ctx = canvasRef.current.getContext("2d");
      ctx.beginPath();
      ctx.moveTo(x, y);
      setIsDrawing(true);
    };

    const draw = (e) => {
      if (!isDrawing) return;
      const { x, y } = getCoords(e);
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      if (toolType === "shapes") {
        // preview shape
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (templateImgObj) ctx.drawImage(templateImgObj, 0, 0, canvas.width, canvas.height);
        drawShape(ctx, startX, startY, x, y, true);
        return;
      }

      ctx.lineWidth = brushSize;
      ctx.lineCap = "round";
      ctx.globalCompositeOperation = isErasing ? "destination-out" : "source-over";
      ctx.strokeStyle = rainbowMode ? getRandomColor() : selectedColor;
      ctx.lineTo(x, y);
      ctx.stroke();
    };

    const stopDrawing = (e) => {
      if (!isDrawing) return;
      setIsDrawing(false);

      if (toolType === "shapes") {
        const { x, y } = getCoords(e);
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        drawShape(ctx, startX, startY, x, y, false);
      }
    };

    const drawShape = (ctx, x1, y1, x2, y2, isPreview) => {
      const width = x2 - x1;
      const height = y2 - y1;
      const centerX = x1 + width / 2;
      const centerY = y1 + height / 2;
      const size = Math.min(Math.abs(width), Math.abs(height));

      const shapes = Array.isArray(selectedShape) ? selectedShape : [selectedShape];

      shapes.forEach((shape) => {
        ctx.fillStyle = rainbowMode ? getRandomColor() : selectedColor;
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = 2;

        switch (shape) {
          case "circle":
            ctx.beginPath();
            ctx.arc(centerX, centerY, size / 2, 0, 2 * Math.PI);
            ctx.fill();
            break;
          case "square":
            ctx.fillRect(x1, y1, width, height);
            break;
          case "triangle":
            ctx.beginPath();
            ctx.moveTo(centerX, y1);
            ctx.lineTo(x1, y2);
            ctx.lineTo(x2, y2);
            ctx.closePath();
            ctx.fill();
            break;
          case "star":
            drawStar(ctx, centerX, centerY, 5, size / 2, size / 4);
            break;
          default:
            break;
        }
      });
    };

    const drawStar = (ctx, x, y, points, outerRadius, innerRadius) => {
      const step = Math.PI / points;
      ctx.beginPath();
      for (let i = 0; i < 2 * points; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = i * step - Math.PI / 2;
        ctx.lineTo(x + radius * Math.cos(angle), y + radius * Math.sin(angle));
      }
      ctx.closePath();
      ctx.fill();
    };

    const getRandomColor = () => {
      const letters = "0123456789ABCDEF";
      let color = "#";
      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
      }
      return color;
    };

    return (
      <canvas
        ref={canvasRef}
        className="bg-white rounded-xl shadow-md w-full h-full touch-none"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
      />
    );
  }
);

export default SketchCanvas;
