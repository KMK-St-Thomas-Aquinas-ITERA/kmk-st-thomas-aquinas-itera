"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';

const DivisionNavigation = ({ divisions, activeDivision, onDivisionChange }) => {
    const scrollContainerRef = useRef(null);
    const [isScrollable, setIsScrollable] = useState(false);
    const [indicatorPosition, setIndicatorPosition] = useState(0); 
    const indicatorWidth = useRef(0);

    const checkScrollable = useCallback(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const { clientWidth, scrollWidth } = container;
        const canScroll = scrollWidth > clientWidth;
        
        setIsScrollable(canScroll);

        if (canScroll) {
            indicatorWidth.current = (clientWidth / scrollWidth) * 100;
        }
    }, []);

    const updateIndicatorPosition = useCallback(() => {
        const container = scrollContainerRef.current;
        if (!container || !isScrollable) return;

        const { clientWidth, scrollWidth, scrollLeft } = container;
        const scrollPercentage = scrollLeft / (scrollWidth - clientWidth);
        setIndicatorPosition(scrollPercentage * (100 - indicatorWidth.current));
    }, [isScrollable]);


    useEffect(() => {
        const timer = setTimeout(checkScrollable, 100);
        
        window.addEventListener('resize', checkScrollable);
        const container = scrollContainerRef.current;
        if (container) {
            container.addEventListener('scroll', updateIndicatorPosition);
        }

        return () => {
            clearTimeout(timer);
            window.removeEventListener('resize', checkScrollable);
            if (container) {
                container.removeEventListener('scroll', updateIndicatorPosition);
            }
        };
    }, [checkScrollable, updateIndicatorPosition, divisions]);

    if (!divisions || divisions.length === 0) return null;

    return (
        <div className="divisions-navigation mb-6">
            <h3 className="text-base md:text-lg font-medium text-secondary mb-3 text-center">Divisi</h3>
            <div className="relative">
                <div
                    ref={scrollContainerRef}
                    className="overflow-x-auto hide-scrollbar pb-2"
                >
                    <div className="flex flex-nowrap justify-center min-w-min gap-2 md:gap-3 mx-auto max-w-full">
                        {divisions.map((div) => (
                            <button
                                key={div.id}
                                className={`px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                                    activeDivision === div.id
                                    ? "bg-secondary text-white shadow-md"
                                    : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                                }`}
                                onClick={() => onDivisionChange(div.id)}
                            >
                                {div.name}
                            </button>
                        ))}
                    </div>
                </div>

                {isScrollable && (
                    <div className="w-full h-1.5 bg-gray-200 rounded-full mt-2">
                        <div
                            className="h-1.5 bg-secondary rounded-full"
                            style={{
                                width: `${indicatorWidth.current}%`,
                                transform: `translateX(${indicatorPosition}%)`,
                            }}
                        ></div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DivisionNavigation;