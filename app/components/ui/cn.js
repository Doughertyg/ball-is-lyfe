/**
 * cn — join Tailwind class names, letting later classes override earlier
 * conflicting ones.
 *
 *   cn('m-1 text-xs', isActive && 'text-teal-600', className)
 *
 * Shared components put their defaults first and the caller's `className`
 * last, so `<BodyText className="mb-1" />` replaces the default `mb-0`
 * instead of depending on Tailwind's CSS ordering.
 *
 * This is a small subset of what the `tailwind-merge` package does. It only
 * knows the utility groups this app uses; if you need more, swap the body of
 * `cn` for `twMerge(clsx(...))` and the call sites stay the same.
 */

const SIDES = {
  '': ['t', 'r', 'b', 'l'],
  x: ['r', 'l'],
  y: ['t', 'b'],
  t: ['t'], r: ['r'], b: ['b'], l: ['l'],
};

const TEXT_SIZES = /^(xs|sm|base|lg|[2-9]?xl|\[\d+(px|rem|em)\])$/;
const TEXT_ALIGN = /^(left|center|right|justify|start|end)$/;
const TEXT_OVERFLOW = /^(ellipsis|clip)$/;
const DISPLAY = /^(block|inline-block|inline|flex|inline-flex|grid|inline-grid|hidden|contents|table)$/;
const POSITION = /^(static|fixed|absolute|relative|sticky)$/;
const FONT_WEIGHTS = /^(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/;
const ROUNDED_CORNERS = { t: ['tl', 'tr'], r: ['tr', 'br'], b: ['br', 'bl'], l: ['tl', 'bl'], tl: ['tl'], tr: ['tr'], br: ['br'], bl: ['bl'] };

/** Returns the list of "slots" a single class occupies, e.g. mx-2 -> ['m:r', 'm:l']. */
function slotsFor(utility) {
  const u = utility.replace(/^-/, '');
  let m;

  if ((m = u.match(/^(m|p)([xytrbl]?)-/))) {
    return SIDES[m[2]].map((side) => `${m[1]}:${side}`);
  }
  if ((m = u.match(/^(min-w|max-w|min-h|max-h|w|h|z|grow|shrink|leading|opacity|line-clamp|whitespace|list|inset|top|left|right|bottom|duration|ease|cursor|items|content|self)(-|$)/))) {
    return [m[1]];
  }
  if ((m = u.match(/^justify-/))) return ['justify'];
  if ((m = u.match(/^overflow-([xy])-/))) return [`overflow:${m[1]}`];
  if (u.startsWith('overflow-')) return ['overflow:x', 'overflow:y'];
  if ((m = u.match(/^flex-(row|col|row-reverse|col-reverse)$/))) return ['flex-direction'];
  if ((m = u.match(/^flex-(wrap|nowrap|wrap-reverse)$/))) return ['flex-wrap'];
  if ((m = u.match(/^text-(.*)$/))) {
    if (TEXT_SIZES.test(m[1])) return ['font-size'];
    if (TEXT_ALIGN.test(m[1])) return ['text-align'];
    if (TEXT_OVERFLOW.test(m[1])) return ['text-overflow'];
    return ['text-color'];
  }
  if ((m = u.match(/^font-(.*)$/))) return [FONT_WEIGHTS.test(m[1]) ? 'font-weight' : 'font-family'];
  if (u.startsWith('bg-')) return ['bg'];
  if (u.startsWith('shadow')) return ['shadow'];
  if ((m = u.match(/^rounded(?:-(tl|tr|br|bl|t|r|b|l))?(?:-|$)/))) {
    const corners = m[1] ? ROUNDED_CORNERS[m[1]] : ['tl', 'tr', 'br', 'bl'];
    return corners.map((c) => `rounded:${c}`);
  }
  if ((m = u.match(/^border(?:-([xytrbl]))?(?:-(\d+|0|\[[^\]]+\]))?$/))) {
    return SIDES[m[1] ?? ''].map((side) => `border-w:${side}`);
  }
  if (u.startsWith('border-')) return ['border-color'];
  if (DISPLAY.test(u)) return ['display'];
  if (POSITION.test(u)) return ['position'];
  return null; // unknown utility: never removed
}

export function cn(...inputs) {
  const classes = inputs
    .flat(Infinity)
    .filter(Boolean)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean);

  // Walk from the end: a class survives only if it still owns at least one
  // slot that a later class hasn't already claimed.
  const claimed = new Set();
  const kept = [];
  for (let i = classes.length - 1; i >= 0; i--) {
    const cls = classes[i];
    const colon = cls.lastIndexOf(':', cls.indexOf('[') === -1 ? undefined : cls.indexOf('['));
    const variant = colon > -1 ? cls.slice(0, colon + 1) : '';
    const slots = slotsFor(colon > -1 ? cls.slice(colon + 1) : cls);

    if (slots == null) {
      if (!kept.includes(cls)) kept.unshift(cls);
      continue;
    }
    const keys = slots.map((s) => variant + s);
    if (keys.some((k) => !claimed.has(k))) {
      keys.forEach((k) => claimed.add(k));
      kept.unshift(cls);
    }
  }
  return kept.join(' ');
}

export default cn;
