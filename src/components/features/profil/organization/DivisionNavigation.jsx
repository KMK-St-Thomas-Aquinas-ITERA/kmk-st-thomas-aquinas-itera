"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";

const DivisionNavigation = ({
  divisions,
  activeDivision,
  onDivisionChange,
}) => {
  const scrollContainerRef = useRef(null);
  const trackRef = useRef(null);
  const buttonRefs = useRef({});
  const indicatorRef = useRef(null);

  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, ready: false });
  const [indicatorStyle, setIndicatorStyle] = useState({ width: 0, left: 0 });
  const [isScrollable, setIsScrollable] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const updatePill = useCallback(() => {
    const activeBtn = buttonRefs.current[activeDivision];
    const track = trackRef.current;
    if (!activeBtn || !track) return;

    setPillStyle({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [activeDivision]);

  const calculateIndicator = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const { clientWidth, scrollWidth, scrollLeft } = container;
    const canScroll = scrollWidth > clientWidth + 1;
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
    updatePill();
    const activeBtn = buttonRefs.current[activeDivision];
    if (activeBtn && isScrollable) {
      activeBtn.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeDivision, divisions, updatePill, isScrollable]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const timer = setTimeout(() => {
      updatePill();
      calculateIndicator();
    }, 80);

    const handleResize = () => {
      updatePill();
      calculateIndicator();
    };

    window.addEventListener("resize", handleResize);
    container.addEventListener("scroll", calculateIndicator);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("scroll", calculateIndicator);
    };
  }, [updatePill, calculateIndicator, divisions]);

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

      const relativeX = clientX - rect.left;
      const maxIndicatorLeft = clientWidth - indicatorWidth;
      const newLeft = Math.max(0, Math.min(relativeX, maxIndicatorLeft));
      const scrollPercentage =
        maxIndicatorLeft > 0 ? newLeft / maxIndicatorLeft : 0;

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

  if (!divisions || divisions.length === 0) return null;

  return (
    <div className="divisions-navigation mb-6">
      <h3 className="text-sm md:text-base font-medium text-[#795900] mb-3 text-center">
        Divisi
      </h3>

      <div className="flex justify-center">
        <div className="relative w-full md:w-auto max-w-full">
          <div
            ref={scrollContainerRef}
            onScroll={calculateIndicator}
            className="overflow-x-auto hide-scrollbar pb-2"
          >
            <div
              ref={trackRef}
              className="relative flex p-1 bg-[#F5EFE2] border border-[#261A00]/10 rounded-xl gap-1 min-w-max mx-auto"
            >
              {pillStyle.ready && (
                <span
                  aria-hidden="true"
                  className="absolute top-1 bottom-1 left-0 rounded-lg bg-[#795900] transition-[transform,width] duration-300 ease-out pointer-events-none"
                  style={{
                    width: `${pillStyle.width}px`,
                    transform: `translateX(${pillStyle.left}px)`,
                  }}
                />
              )}

              {divisions.map((div) => {
                const isActive = activeDivision === div.id;
                return (
                  <button
                    key={div.id}
                    ref={(el) => {
                      buttonRefs.current[div.id] = el;
                    }}
                    type="button"
                    className={`relative z-10 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                      isActive
                        ? pillStyle.ready
                          ? "text-[#FFF8EB]"
                          : "bg-[#795900] text-[#FFF8EB]"
                        : "text-[#4A3F32] hover:bg-[#261A00]/5"
                    }`}
                    onClick={() => onDivisionChange(div.id)}
                  >
                    {div.name}
                  </button>
                );
              })}
            </div>
          </div>

          {isScrollable && (
            <div
              onMouseDown={handleDragStart}
              onTouchStart={handleDragStart}
              className="w-full h-1.5 bg-[#261A00]/10 rounded-full mt-2 relative cursor-pointer"
            >
              <div
                ref={indicatorRef}
                className="absolute h-1.5 bg-[#795900] rounded-full pointer-events-none"
                style={{
                  width: `${indicatorStyle.width}px`,
                  transform: `translateX(${indicatorStyle.left}px)`,
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DivisionNavigation;
