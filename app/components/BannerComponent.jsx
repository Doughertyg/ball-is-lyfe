import React from 'react';
import { cn, DetailsText } from './ui/index.js';

const BANNER_TYPES = {
  INFO: 'info',
  WARNING: 'warning',
  ERROR: 'error'
}

// Colors per banner type come from the design tokens. `color` /
// `backgroundColor` props still accept any CSS color as an override.
const BANNER_TYPE_CLASSES = {
  [BANNER_TYPES.ERROR]: 'text-red-700 bg-danger-subtle border-red-200',
  [BANNER_TYPES.INFO]: 'text-slate-600 bg-surface-muted border-line',
  [BANNER_TYPES.WARNING]: 'text-amber-800 bg-amber-50 border-amber-200',
};

const MARGIN_TOP_CLASSES = { '0': 'mt-0', '8px': 'mt-2', '10px': 'mt-2.5' };
const MARGIN_BOTTOM_CLASSES = { '0': 'mb-0', '8px': 'mb-2' };

/**
 * Component that displays a banner message
 *   type prop should be used to set the styling of the banner
 *   types supported: error, warning, info
 *  ,--------------------------------------,
 * :            Banner message              :
 *  '--------------------------------------'
 */
const BannerComponent = ({ backgroundColor, color, title, type, subtitle, marginBottom, marginTop }) => {
  return (
    <div
      className={cn(
        'rounded-2xl border border-line px-4 py-3 bg-surface-muted text-sm font-medium text-ink',
        BANNER_TYPE_CLASSES[type],
        MARGIN_TOP_CLASSES[marginTop ?? '8px'] ?? '',
        MARGIN_BOTTOM_CLASSES[marginBottom ?? '0'],
      )}
      style={{
        // caller-supplied colors are arbitrary CSS values, so they stay inline
        backgroundColor: backgroundColor ?? undefined,
        color: color ?? undefined,
        marginTop: MARGIN_TOP_CLASSES[marginTop ?? '8px'] == null ? marginTop : undefined,
        marginBottom: MARGIN_BOTTOM_CLASSES[marginBottom ?? '0'] == null ? marginBottom : undefined,
      }}>
      <div className="flex justify-center overflow-auto items-center">
        <div className="flex justify-center overflow-auto flex-col items-center">
          {title}
          {subtitle && (
            <DetailsText className="overflow-hidden">
              {subtitle}
            </DetailsText>
          )}
        </div>
      </div>
    </div>
  )
}

export default BannerComponent;
