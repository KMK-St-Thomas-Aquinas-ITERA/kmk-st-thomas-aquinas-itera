"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";

const PeriodToggle = ({ activePeriod, handlePeriodChange, periods }) => {
  const scrollContainerRef = useRef(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ width: 0, left: 0 });
  const [isScrollable, setIsScrollable] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const indicatorRef = useRef(null);

  const calculateIndicator = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const { clientWidth, scrollWidth, scrollLeft } = container;
    const canScroll = scrollWidth > clientWidth;
    setIsScrollable(canScroll);

    if (canScroll) {
      const width = (clientWidth / scrollWidth) * clientWidth;
      const maxIndicatorLeft = clientWidth - width;
      const scrollPercentage = scrollLeft / (scrollWidth - clientWidth);
      const left = scrollPercentage * maxIndicatorLeft;

      setIndicatorStyle({ width, left });
    }
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const timer = setTimeout(calculateIndicator, 100);
    window.addEventListener("resize", calculateIndicator);
    container.addEventListener("scroll", calculateIndicator);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", calculateIndicator);
      container.removeEventListener("scroll", calculateIndicator);
    };
  }, [calculateIndicator, periods]);

  const handleDragStart = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragMove = useCallback(
    (clientX) => {
      if (!isDragging || !scrollContainerRef.current || !indicatorRef.current)
        return;

      const container = scrollContainerRef.current;
      const indicator = indicatorRef.current;
      const rect = indicator.parentElement.getBoundingClientRect();
      const { clientWidth, scrollWidth } = container;
      const indicatorWidth = indicatorStyle.width;

      let relativeX = clientX - rect.left;

      const maxIndicatorLeft = clientWidth - indicatorWidth;
      const newLeft = Math.max(0, Math.min(relativeX, maxIndicatorLeft));
      const scrollPercentage = newLeft / maxIndicatorLeft;

      container.scrollLeft = scrollPercentage * (scrollWidth - clientWidth);
    },
    [isDragging, indicatorStyle.width]
  );

  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => handleDragMove(e.clientX);
    const handleTouchMove = (e) => handleDragMove(e.touches[0].clientX);

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleDragEnd);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleDragEnd);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleDragEnd);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleDragEnd);
    };
  }, [isDragging, handleDragMove, handleDragEnd]);

  return (
    <div className="period-toggle w-full overflow-hidden">
      <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-4 p-2 md:p-4">
        <p className="text-gray-700 font-medium shrink-0">Pilih Periode:</p>

        <div className="relative w-full md:w-auto max-w-full">
          <div
            ref={scrollContainerRef}
            onScroll={calculateIndicator}
            className="overflow-x-auto hide-scrollbar pb-2"
          >
            <div className="flex p-1 bg-[#F5EFE2] border border-[#261A00]/10 rounded-xl gap-1 min-w-max">
              {[...periods].reverse().map((period) => (
                <button
                  key={period.id}
                  className={`period-btn px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap tabular-nums ${
                    activePeriod === period.id
                      ? "bg-[#8B2E2F] text-[#FFF8EB]"
                      : "text-[#4A3F32] hover:bg-[#261A00]/5"
                  }`}
                  onClick={() => handlePeriodChange(period.id)}
                >
                  {period.label}
                </button>
              ))}
            </div>
          </div>

          {isScrollable && (
            <div
              onMouseDown={handleDragStart}
              onTouchStart={handleDragStart}
              className="w-full h-1.5 bg-gray-200 rounded-full mt-2 relative cursor-pointer"
            >
              <div
                ref={indicatorRef}
                className="absolute h-1.5 bg-primary rounded-full pointer-events-none"
                style={{
                  width: `${indicatorStyle.width}px`,
                  transform: `translateX(${indicatorStyle.left}px)`,
                }}
              ></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PeriodToggle;
