/** The easing curve every animation on the site uses. */
export const ease = [0.165, 0.84, 0.44, 1] as const;

/** Slow the curve down for large movements. */
export function slower(factor: number) {
  ease[0] = ease[0] / factor;
  return ease;
}
