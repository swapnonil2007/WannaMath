import React from "react";
import Image from "next/image";
import { DOODLE_CATALOG, type DoodleId } from "@/lib/doodles/catalog";

export interface DoodleProps {
  id: DoodleId;
  maxWidth?: number;
  maxHeight?: number;
  whisper?: string;
  showWhisper?: boolean;
  whisperPlacement?: "top" | "bottom";
  whisperAlign?: "center" | "left" | "right";
  eager?: boolean;
  lowPriority?: boolean;
  tiltDeg?: number;
  className?: string;
}

export function Doodle({
  id,
  maxWidth = 96,
  maxHeight = 96,
  whisper,
  showWhisper = true,
  whisperPlacement = "top",
  whisperAlign = "center",
  eager = false,
  lowPriority = false,
  tiltDeg,
  className = "",
}: DoodleProps) {
  const entry = DOODLE_CATALOG[id];
  const scale = Math.min(maxWidth / entry.width, maxHeight / entry.height);
  const displayWidth = Math.max(1, Math.round(entry.width * scale));
  const displayHeight = Math.max(1, Math.round(entry.height * scale));
  const defaultTilt = entry.facing === "right" ? 2.5 : -2.5;
  const resolvedTilt = tiltDeg ?? defaultTilt;
  const whisperText = whisper ?? entry.defaultWhisper;

  const whisperClasses = [
    "doodle-whisper",
    whisperPlacement === "bottom" ? "doodle-whisper--bottom" : "",
    whisperAlign === "left" ? "doodle-whisper--left" : "",
    whisperAlign === "right" ? "doodle-whisper--right" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      aria-hidden="true"
      data-nosnippet=""
      data-doodle-id={id}
      data-doodle-tone={entry.tone}
      data-doodle-facing={entry.facing}
      className={`doodle-frame ${className}`.trim()}
      style={
        {
          "--doodle-tilt": `${resolvedTilt}deg`,
        } as React.CSSProperties
      }
    >
      <Image
        src={`/images/doodles/${entry.file}`}
        alt=""
        width={displayWidth}
        height={displayHeight}
        sizes={`${displayWidth}px`}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={lowPriority ? "low" : eager ? undefined : "low"}
        draggable={false}
        className="doodle-img"
      />
      {showWhisper && whisperText && (
        <span className={whisperClasses}>{whisperText}</span>
      )}
    </span>
  );
}

export interface DoodleGazeRowProps {
  doodleId: DoodleId;
  maxWidth?: number;
  maxHeight?: number;
  whisper?: string;
  whisperPlacement?: "top" | "bottom";
  eager?: boolean;
  align?: "center" | "start";
  className?: string;
  contentClassName?: string;
  doodleClassName?: string;
  children: React.ReactNode;
}

/**
 * Automatically places right-facing doodles on the LEFT (looking right into content)
 * and left/center-facing doodles on the RIGHT (looking left into content).
 */
export function DoodleGazeRow({
  doodleId,
  maxWidth = 104,
  maxHeight = 96,
  whisper,
  whisperPlacement = "top",
  eager = false,
  align = "center",
  className = "",
  contentClassName = "min-w-0 flex-1",
  doodleClassName = "hidden md:inline-flex",
  children,
}: DoodleGazeRowProps) {
  const entry = DOODLE_CATALOG[doodleId];
  const placeLeft = entry.facing === "right";
  const alignClass = align === "start" ? "sm:items-start" : "sm:items-center";

  const doodleNode = (
    <Doodle
      id={doodleId}
      maxWidth={maxWidth}
      maxHeight={maxHeight}
      whisper={whisper}
      whisperPlacement={whisperPlacement}
      whisperAlign={placeLeft ? "left" : "right"}
      eager={eager}
      className={doodleClassName}
    />
  );

  return (
    <div
      className={`flex flex-col sm:flex-row ${alignClass} justify-between gap-6 ${className}`.trim()}
    >
      {placeLeft && doodleNode}
      <div className={contentClassName}>{children}</div>
      {!placeLeft && doodleNode}
    </div>
  );
}
