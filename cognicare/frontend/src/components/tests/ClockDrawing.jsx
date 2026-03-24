import { useRef, useState, useEffect, useCallback } from "react";
import { TestProgressHeader } from "../shared/UI";
import { Trash2 } from "lucide-react";

export default function ClockDrawing({ onComplete, testIndex, totalTests }) {
  const canvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [started] = useState(Date.now());

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    // Draw clock circle
    ctx.clearRect(0, 0, 300, 300);
    ctx.beginPath();
    ctx.arc(150, 150, 140, 0, 2 * Math.PI);
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 3;
    ctx.stroke();
    // Draw hour numbers
    ctx.font = "bold 16px DM Sans, sans-serif";
    ctx.fillStyle = "#334155";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const nums = [12,1,2,3,4,5,6,7,8,9,10,11];
    nums.forEach((n, i) => {
      const angle = (i / 12) * 2 * Math.PI - Math.PI / 2;
      const x = 150 + 118 * Math.cos(angle);
      const y = 150 + 118 * Math.sin(angle);
      ctx.fillText(n, x, y);
    });
    // Center dot
    ctx.beginPath();
    ctx.arc(150, 150, 4, 0, 2 * Math.PI);
    ctx.fillStyle = "#334155";
    ctx.fill();
  }, []);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const startDraw = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const { x, y } = getPos(e, canvas);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    setDrawing(true);
    setHasDrawn(true);
  };

  const draw = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const { x, y } = getPos(e, canvas);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = () => setDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, 300, 300);
    // Redraw base clock
    ctx.beginPath();
    ctx.arc(150, 150, 140, 0, 2 * Math.PI);
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.font = "bold 16px DM Sans, sans-serif";
    ctx.fillStyle = "#334155";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    [12,1,2,3,4,5,6,7,8,9,10,11].forEach((n, i) => {
      const angle = (i / 12) * 2 * Math.PI - Math.PI / 2;
      ctx.fillText(n, 150 + 118 * Math.cos(angle), 150 + 118 * Math.sin(angle));
    });
    ctx.beginPath();
    ctx.arc(150, 150, 4, 0, 2 * Math.PI);
    ctx.fillStyle = "#334155";
    ctx.fill();
    setHasDrawn(false);
  };

  const handleSubmit = useCallback(() => {
    const imageData = canvasRef.current.toDataURL("image/png");
    const time = Math.round((Date.now() - started) / 1000);
    // Score 0 = pending doctor review
    onComplete({
      score: 0,
      maxScore: 5,
      timeTaken: time,
      responses: [{ imageData, doctorReviewRequired: true }],
      doctorReviewRequired: true,
    });
  }, [started, onComplete]);

  return (
    <div className="page-enter">
      <TestProgressHeader current={testIndex + 1} total={totalTests} testName="Clock Drawing Test" />

      <div className="card max-w-lg mx-auto text-center">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-6 text-sm text-amber-700">
          📋 Draw the clock hands to show <strong>10 minutes past 11 (11:10)</strong>
        </div>

        <div className="flex justify-center mb-4">
          <canvas
            ref={canvasRef}
            width={300} height={300}
            className="border-2 border-slate-200 rounded-2xl cursor-crosshair shadow-inner"
            style={{ maxWidth: "300px", width: "100%" }}
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={endDraw}
            onMouseLeave={endDraw}
            onTouchStart={startDraw}
            onTouchMove={draw}
            onTouchEnd={endDraw}
          />
        </div>

        <div className="flex gap-3 justify-center">
          <button onClick={clearCanvas} className="btn-secondary flex items-center gap-2">
            <Trash2 className="h-4 w-4" /> Clear
          </button>
          <button onClick={handleSubmit} className="btn-primary" disabled={!hasDrawn}>
            Submit Drawing →
          </button>
        </div>
      </div>

      <p className="text-center text-xs text-slate-400 mt-4">
        Draw two hands: the hour hand pointing to 11, and the minute hand pointing to 2.
        A doctor will review your drawing.
      </p>
    </div>
  );
}
