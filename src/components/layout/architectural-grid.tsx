import React from "react";

/**
 * 5-column architectural hairline vertical grid lines spanning full viewport height.
 * Recreates the exact quiet museum-gallery structural tension of referencestyle.mp4.
 */
export function ArchitecturalGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-5 px-6 md:px-14"
    >
      <div className="border-x border-white/[0.045]" />
      <div className="hidden border-r border-white/[0.045] md:block" />
      <div className="hidden border-r border-white/[0.045] md:block" />
      <div className="hidden border-r border-white/[0.045] md:block" />
      <div className="border-r border-white/[0.045]" />
    </div>
  );
}
