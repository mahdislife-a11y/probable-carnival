"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { GripVertical } from "lucide-react";

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  label: string;
  alt: string;
}

export function BeforeAfterSlider({ before, after, label, alt }: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const getPositionFromEvent = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!dragging) return;
      getPositionFromEvent(e.clientX);
    },
    [dragging, getPositionFromEvent],
  );

  const onTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!dragging) return;
      getPositionFromEvent(e.touches[0].clientX);
    },
    [dragging, getPositionFromEvent],
  );

  const stopDragging = useCallback(() => setDragging(false), []);

  useEffect(() => {
    if (dragging) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("mouseup", stopDragging);
      window.addEventListener("touchend", stopDragging);
    }
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseup", stopDragging);
      window.removeEventListener("touchend", stopDragging);
    };
  }, [dragging, onMouseMove, onTouchMove, stopDragging]);

  return (
    <div className="flex flex-col gap-0">
      <div
        ref={containerRef}
        className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl select-none cursor-col-resize group"
        onMouseDown={() => setDragging(true)}
        onTouchStart={() => setDragging(true)}
      >
        {/* Before image — full width base */}
        <div className="absolute inset-0">
          <Image
            src={before}
            alt={`Before — ${alt}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <span className="absolute top-4 left-4 text-xs font-semibold bg-black/50 text-white px-2.5 py-1 rounded-full backdrop-blur-sm tracking-wide">
            Before
          </span>
        </div>

        {/* After image — clipped to the right of the handle */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        >
          <Image
            src={after}
            alt={`After — ${alt}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <span className="absolute top-4 right-4 text-xs font-semibold bg-pb-cyan/90 text-white px-2.5 py-1 rounded-full backdrop-blur-sm tracking-wide">
            After
          </span>
        </div>

        {/* Divider line */}
        <div
          className="absolute inset-y-0 w-px bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)]"
          style={{ left: `${position}%` }}
        />

        {/* Drag handle */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center transition-transform duration-100 group-hover:scale-110"
          style={{ left: `${position}%` }}
        >
          <GripVertical size={18} className="text-pb-dark/70" strokeWidth={2} />
        </div>
      </div>

      {/* Job label */}
      <div className="mt-3 px-1">
        <p className="text-sm font-semibold text-pb-dark font-[family-name:var(--font-display)] tracking-wide">
          {label}
        </p>
      </div>
    </div>
  );
}
