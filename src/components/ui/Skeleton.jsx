import React from 'react';

const Skeleton = ({ className, ...props }) => {
  return (
    <div
      className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded ${className}`}
      {...props}
    />
  );
};

// Skeleton untuk Card Berita
export const NewsCardSkeleton = () => (
  <div className="flex flex-col md:flex-row overflow-hidden bg-white rounded-xl shadow-sm border border-gray-100 h-64">
    <div className="relative md:w-1/3 h-full">
      <Skeleton className="h-full w-full" />
    </div>
    <div className="flex flex-col p-6 md:w-2/3 justify-between">
      <div>
        <div className="flex gap-2 mb-3">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
        <Skeleton className="h-8 w-3/4 mb-3" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-2/3 mb-6" />
      </div>
      <Skeleton className="h-10 w-40 rounded-lg" />
    </div>
  </div>
);

// Skeleton untuk Kartu Feature
export const FeatureCardSkeleton = () => (
  <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm">
    <Skeleton className="w-16 h-16 rounded-full mb-4" />
    <Skeleton className="h-6 w-36 mb-3" />
    <Skeleton className="h-4 w-full mb-2" />
    <Skeleton className="h-4 w-full mb-2" />
    <Skeleton className="h-4 w-3/4" />
  </div>
);

// Skeleton untuk Card Event
export const EventCardSkeleton = () => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden">
    <Skeleton className="h-48 w-full" />
    <div className="p-6">
      <Skeleton className="h-7 w-3/4 mb-2" />
      <Skeleton className="h-4 w-full mb-1" />
      <Skeleton className="h-4 w-full mb-4" />
      <Skeleton className="h-5 w-5/6 mb-4" />
      <Skeleton className="h-10 w-32 rounded-lg" />
    </div>
  </div>
);

export default Skeleton;