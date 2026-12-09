"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Set true to opt out of the interactive 3D cursor-tracking tilt effect */
  disableTilt?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      children,
      disableTilt = false,
      onPointerMove,
      onPointerLeave,
      style,
      ...props
    },
    forwardedRef
  ) => {
    const localRef = React.useRef<HTMLDivElement | null>(null);
    const glareRef = React.useRef<HTMLDivElement | null>(null);
    const rafRef = React.useRef<number | null>(null);

    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        localRef.current = node;
        if (typeof forwardedRef === "function") {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef]
    );

    React.useEffect(() => {
      return () => {
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
        }
      };
    }, []);

    const handlePointerMove = React.useCallback(
      (e: React.PointerEvent<HTMLDivElement>) => {
        onPointerMove?.(e);
        if (disableTilt || e.pointerType !== "mouse") return;
        if (
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          return;
        }

        const el = localRef.current;
        if (!el) return;

        const clientX = e.clientX;
        const clientY = e.clientY;

        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
        }

        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = null;
          const rect = el.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;

          const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
          const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
          const nx = px * 2 - 1;
          const ny = py * 2 - 1;

          // Adaptive tilt: lively ~5.5deg on compact cards, refined ~2.2deg on large containers
          const maxDim = Math.max(rect.width, rect.height);
          const maxTilt = Math.max(
            1.8,
            Math.min(5.5, 2000 / Math.max(320, maxDim))
          );

          const rx = -ny * maxTilt;
          const ry = nx * maxTilt;

          el.style.willChange = "transform";
          el.style.transition =
            "transform 120ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease";
          el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -3px, 0)`;

          const glare = glareRef.current;
          if (glare) {
            glare.style.background = `radial-gradient(360px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255, 255, 255, 0.085), transparent 62%)`;
            glare.style.opacity = "1";
          }
        });
      },
      [disableTilt, onPointerMove]
    );

    const handlePointerLeave = React.useCallback(
      (e: React.PointerEvent<HTMLDivElement>) => {
        onPointerLeave?.(e);
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        const el = localRef.current;
        if (el && !disableTilt) {
          el.style.transition =
            "transform 460ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease";
          el.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
          el.style.willChange = "auto";
        }
        const glare = glareRef.current;
        if (glare) {
          glare.style.opacity = "0";
        }
      },
      [disableTilt, onPointerLeave]
    );

    return (
      <div
        ref={setRefs}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transformStyle: disableTilt ? undefined : "preserve-3d",
          ...style,
        }}
        className={cn(
          "relative rounded-xl border border-[#2c2e36] bg-[#101115] text-card-foreground transition-colors duration-200",
          className
        )}
        {...props}
      >
        {!disableTilt && (
          <div
            ref={glareRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300"
          />
        )}
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-lg font-semibold leading-tight tracking-tight", className)}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm leading-relaxed text-muted-foreground", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
