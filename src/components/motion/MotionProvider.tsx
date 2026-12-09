"use client";

import React from "react";
import { MotionConfig } from "motion/react";

/** Global Motion configuration respecting OS reduced-motion preferences. */
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
