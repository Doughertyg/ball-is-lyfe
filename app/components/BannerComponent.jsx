import React from 'react';

const BANNER_TYPES = {
  INFO: 'info',
  ERROR: 'error'
}

const BANNER_TYPE_COLORS = {
  ERROR: 'red',
  INFO: 'dimgrey'
}

const BANNER_TYPE_BACKGROUND_COLORS = {
  ERROR: 'rgba(255, 0, 0, 0.1)',
  INFO: 'rgba(239, 239, 239, 1)'
}

const MARGIN_TOP_CLASSES = { '0': 'mt-0', '8px': 'mt-2', '10px': 'mt-[10px]' };
const MARGIN_BOTTOM_CLASSES = { '0': 'mb-0', '8px': 'mb-2' };

/**
 * Component that displays a banner message
 *   type prop should be used to set the styling of the banner
 *   types supported: error, info
 *  ,--------------------------------------,
 * :            Banner message              :
 *  '--------------------------------------'
 */
const BannerComponent = ({ backgroundColor: backgroundColorProp, color: colorProp, title, type, subtitle, marginBottom, marginTop }) => {
  const backgroundColor = backgroundColorProp ? backgroundColorProp :
    type === BANNER_TYPES.ERROR ? BANNER_TYPE_BACKGROUND_COLORS.ERROR :
    type === BANNER_TYPES.INFO ? BANNER_TYPE_BACKGROUND_COLORS.INFO :
    null;
  const color = colorProp ? colorProp :
    type === BANNER_TYPES.ERROR ? BANNER_TYPE_COLORS.ERROR :
    type === BANNER_TYPES.INFO ? BANNER_TYPE_COLORS.INFO :
    null;

  return (
    <div
      className={[
        'rounded-lg border border-black/10 p-3',
        backgroundColor == null ? 'bg-[rgba(239,239,239,1)]' : '',
        color == null ? 'text-black' : '',
        MARGIN_TOP_CLASSES[marginTop ?? '8px'] ?? '',
        MARGIN_BOTTOM_CLASSES[marginBottom ?? '0'] ?? '',
      ].join(' ')}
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
            <div className="text-xs font-light text-[#696969] overflow-hidden">
              {subtitle}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default BannerComponent;
