import React from "react";

const SkeletonCard = () => (
  <div className="card overflow-hidden animate-pulse">
    <div className="h-44 bg-surface-200" />
    <div className="p-5 space-y-3">
      <div className="h-3 bg-surface-200 rounded-full w-1/3" />
      <div className="h-4 bg-surface-200 rounded-full w-3/4" />
      <div className="h-3 bg-surface-200 rounded-full w-full" />
      <div className="h-3 bg-surface-200 rounded-full w-2/3" />
      <div className="pt-4 border-t border-surface-100 flex justify-between items-center">
        <div className="h-6 bg-surface-200 rounded-full w-20" />
        <div className="flex gap-2">
          <div className="h-8 w-8 bg-surface-200 rounded-lg" />
          <div className="h-8 w-8 bg-surface-200 rounded-lg" />
        </div>
      </div>
    </div>
  </div>
);

const LoadingGrid = ({ count = 8 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default LoadingGrid;