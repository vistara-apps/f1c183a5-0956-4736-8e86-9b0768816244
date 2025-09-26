'use client';

import { useEffect, useRef } from 'react';

interface HistoricalData {
  timestamp: Date;
  watts: number;
}

interface SimpleChartProps {
  data: HistoricalData[];
}

export function SimpleChart({ data }: SimpleChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !data.length) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Chart dimensions
    const width = rect.width;
    const height = rect.height;
    const padding = 20;

    // Find min/max values
    const watts = data.map(d => d.watts);
    const minWatts = Math.min(...watts);
    const maxWatts = Math.max(...watts);

    // Draw grid lines
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;

    // Horizontal grid lines
    for (let i = 0; i <= 4; i++) {
      const y = padding + (height - 2 * padding) * (i / 4);
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();

      // Y-axis labels
      const value = maxWatts - (maxWatts - minWatts) * (i / 4);
      ctx.fillStyle = '#6b7280';
      ctx.font = '10px system-ui';
      ctx.textAlign = 'right';
      ctx.fillText(`${Math.round(value)}W`, padding - 5, y + 3);
    }

    // Draw line chart
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 2;
    ctx.beginPath();

    data.forEach((point, index) => {
      const x = padding + (width - 2 * padding) * (index / (data.length - 1));
      const y = padding + (height - 2 * padding) * (1 - (point.watts - minWatts) / (maxWatts - minWatts));

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    // Draw points
    ctx.fillStyle = '#2563eb';
    data.forEach((point, index) => {
      const x = padding + (width - 2 * padding) * (index / (data.length - 1));
      const y = padding + (height - 2 * padding) * (1 - (point.watts - minWatts) / (maxWatts - minWatts));

      ctx.beginPath();
      ctx.arc(x, y, 3, 0, 2 * Math.PI);
      ctx.fill();
    });

  }, [data]);

  return (
    <div className="w-full h-48">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}

