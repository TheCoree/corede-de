"use client";

import React, { useRef, forwardRef } from "react";
import { FaWordpress, FaGlobe, FaPhp, FaReact } from "react-icons/fa";
import { SiNextdotjs, SiVuedotjs, SiNginx } from "react-icons/si";
import { cn } from "@/lib/utils";
import { AnimatedBeam } from "@/components/magicui/animated-beam";

const Circle = forwardRef(({ className, children }, ref) => (
  <div
    ref={ref}
    className={cn(
      "z-10 flex size-12 items-center justify-center rounded-full border-2 border-border bg-white p-3 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]",
      className,
    )}
  >
    {children}
  </div>
));
Circle.displayName = "Circle";

export function AnimatedBeamMultipleOutputDemo({ className }) {
  const containerRef = useRef(null);
  const div1Ref = useRef(null);
  const div2Ref = useRef(null);
  const div3Ref = useRef(null);
  const div4Ref = useRef(null);
  const div5Ref = useRef(null);
  const div6Ref = useRef(null);
  const div7Ref = useRef(null);

  return (
    <div
      className={cn(
        "relative flex h-[500px] w-full items-center justify-center overflow-hidden p-10",
        className,
      )}
      ref={containerRef}
    >
      <div className="flex size-full max-w-lg flex-row items-stretch justify-between gap-10">
        <div className="flex flex-col justify-center gap-2">
          <Circle ref={div1Ref}>
            <SiNextdotjs size="2em" />
          </Circle>
          <Circle ref={div2Ref}>
            <SiVuedotjs size="2em" />
          </Circle>
          <Circle ref={div3Ref}>
            <FaWordpress size="2em" />
          </Circle>
          <Circle ref={div4Ref}>
            <SiNginx size="2em" />
          </Circle>
          <Circle ref={div5Ref}>
            <FaPhp size="2em" />
          </Circle>
        </div>
        <div className="flex flex-col justify-center">
          <Circle ref={div6Ref} className="size-16">
            <FaReact size="3em" className="text-blue-500" />
          </Circle>
        </div>
        <div className="flex flex-col justify-center">
          <Circle ref={div7Ref}>
            <FaGlobe size="2em" />
          </Circle>
        </div>
      </div>

      {/* Beam connections */}
      {[div1Ref, div2Ref, div3Ref, div4Ref, div5Ref].map((fromRef, i) => (
        <AnimatedBeam
          key={i}
          containerRef={containerRef}
          fromRef={fromRef}
          toRef={div6Ref}
        />
      ))}
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={div6Ref}
        toRef={div7Ref}
      />
    </div>
  );
}
