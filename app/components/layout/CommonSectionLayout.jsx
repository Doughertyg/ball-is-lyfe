import React from 'react';

// type Props = {
//   title: string;
//   subTitle?: string;
//   rightComponent?: React.ReactElement;
//   layout?: 'row' | 'grid' | 'stack';
//   children: Array<React.ReactElement>
// }

const LAYOUT_CLASSES = {
  // horizontally scrolling strip of tiles (default)
  row: 'flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-1 px-1 pt-1 pb-3',
  // wrapping responsive grid of tiles
  grid: 'grid grid-cols-1 gap-4 sm:grid-cols-2',
  // full-width content (tables, forms)
  stack: 'flex flex-col gap-4',
};

/**
 * Common Section Layout component
 * - white rounded panel with a title, optional subtitle and action(s)
 * - renders children content
 *
 * ╭──────────────────────────────╮
 * │ Section            [ + Add ] │
 * │ |````| |````| |````| |````|  │
 * │ | Cn | | Cn2| | Cn3| | Cn4|  │
 * ╰──────────────────────────────╯
 */
const CommonSectionLayout = ({
  title,
  subTitle,
  rightComponent,
  layout = 'row',
  children
}) => {
  return (
    <section className='flex w-full flex-col rounded-hero border border-line bg-white p-5 shadow-card sm:p-7'>
      <div className='mb-5 flex flex-wrap items-center justify-between gap-3'>
        <div className='flex flex-col'>
          <h2 className='font-display text-lg font-bold tracking-tight text-ink'>{title}</h2>
          {subTitle && <p className='text-xs text-muted'>{subTitle}</p>}
        </div>
        {rightComponent && <div className='flex items-center gap-2'>{rightComponent}</div>}
      </div>
      <div className={LAYOUT_CLASSES[layout] ?? LAYOUT_CLASSES.row}>
        {children}
      </div>
    </section>
  )
}

export default CommonSectionLayout;
