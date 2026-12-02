/**
 * cn: build a className from conditional parts, letting later Tailwind
 * classes override earlier conflicting ones.
 *
 *   cn('m-1 text-xs', isActive && 'text-accent', className)
 *
 * Shared components put their defaults first and the caller's `className`
 * last, so `<BodyText className="mb-1" />` replaces the default margin
 * instead of depending on the order of rules in Tailwind's CSS.
 *
 * - clsx handles the conditional/array/object inputs.
 * - tailwind-merge (v2.x, the line that supports Tailwind v3) resolves
 *   conflicts. It is told about the custom design tokens in
 *   tailwind.config.js so e.g. `shadow-card` and `shadow-none` are known to
 *   conflict. Add new token names here when you add them to the config.
 */
import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: ['control', 'row', 'avatar-lg', 'tile-w', 'tile-h', 'card', 'page'],
    },
    classGroups: {
      shadow: [{
        shadow: [
          'card', 'card-hover', 'popover', 'modal', 'brand',
          'glow-default', 'glow-active', 'glow-confirmed', 'glow-inactive', 'glow-draft', 'glow-cancelled',
        ],
      }],
      z: [{ z: ['dropdown', 'modal', 'popover'] }],
      'max-w': [{ 'max-w': ['card', 'page'] }],
      rounded: [{ rounded: ['pill', 'card', 'hero'] }],
      'font-family': [{ font: ['display'] }],
      duration: [{ duration: ['expand', 'fade'] }],
    },
  },
});

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default cn;
