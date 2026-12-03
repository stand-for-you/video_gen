import React, { useRef, useLayoutEffect } from 'react';
import * as THREE from 'three';
import { applyInk, INK } from './ink';
// Wrap any 3D subtree to give every solid body in it a drawn ink line. See src/k3/ink.ts for how the line is made.
// The effect runs after each render and marks what it has already handled, so a shot pays one cheap traversal per frame
// and anything that appears later (a prop carried in halfway through a shot) still gets its line.
// LINE WEIGHTS (pixels at this composition's height): people 3.2, the creature 4.2, props 2-3. Heavier than that starts
// to eat the model; lighter than 2 disappears on a dark wall, which is the whole reason the line exists.
export const Ink: React.FC<{ px?: number; color?: string; minR?: number; children?: React.ReactNode }> =
  ({ px = 3.2, color = INK, minR = 0.04, children }) => {
    const ref = useRef<THREE.Group>(null);
    useLayoutEffect(() => { if (ref.current && px > 0) applyInk(ref.current, px, color, minR); });
    return <group ref={ref}>{children}</group>;
  };
