import React from 'react';

// type Props = {
//   title: string;
//   description: string;
//   eyebrow?: string | React.ReactElement;
//   loading?: boolean;
//   subTitle?: string | React.ReactElement;
//   rightContent?: React.ReactElement;
//   style?: {
//     backgroundColor?: string;
//   }
// }

/**
 * PageBanner common component: a dark "hero" card with the page title,
 * optional eyebrow chips, subtitle, description and action buttons.
 *
 *  ╭──────────────────────────────────────────────────────╮
 *  │  [EYEBROW]                                            │
 *  │  Title                                                │
 *  │  description...                                       │
 *  │  ⌖ subtitle                                           │
 *  │  [ action ] [ action ]                                │
 *  ╰──────────────────────────────────────────────────────╯
 */
const BannerShell = ({ backgroundColor, children }) => (
  <div
    className='relative w-full overflow-hidden rounded-hero bg-gradient-to-br from-ink via-[#0b1030] to-[#050816] shadow-card ring-1 ring-white/5'
    style={backgroundColor ? { background: backgroundColor } : undefined}>
    {/* soft brand glows */}
    <div className='pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/30 blur-3xl' />
    <div className='pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl' />
    <div className='relative px-6 py-8 sm:px-10 sm:py-10'>
      {children}
    </div>
  </div>
);

const PageBanner = ({
  title,
  description,
  eyebrow,
  loading,
  subTitle,
  rightContent,
  style: {
    backgroundColor
  } = {}
}) => {
  if (loading) {
    return <LoadingBanner style={{ backgroundColor }} />;
  }

  return (
    <BannerShell backgroundColor={backgroundColor}>
      {eyebrow && (
        <div className='mb-4 flex flex-wrap items-center gap-2'>
          {typeof eyebrow === 'string' ? (
            <span className='chip bg-brand text-white shadow-brand'>{eyebrow}</span>
          ) : eyebrow}
        </div>
      )}
      <h1 className='font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl'>{title}</h1>
      {description && (
        <p className='mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base'>
          {description}
        </p>
      )}
      {subTitle && typeof subTitle === 'string' ? (
        <div className='mt-3 flex items-center gap-2 text-sm font-medium text-slate-200'>
          <span className='h-1.5 w-1.5 rounded-full bg-brand' />
          {subTitle}
        </div>
      ) : subTitle ? (
        <div className='mt-3 text-slate-200'>{subTitle}</div>
      ) : null}
      {rightContent && (
        <div className='mt-6 flex flex-wrap items-center gap-3'>
          {rightContent}
        </div>
      )}
    </BannerShell>
  )
}

// type LoadingBannerProps = {
//   style?: {
//     backgroundColor?: string;
//   }
// }

const LoadingBanner = ({
  style: {
    backgroundColor
  } = {}
}) => {
  return (
    <BannerShell backgroundColor={backgroundColor}>
      <div className='h-5 w-32 rounded-pill bg-white/10 animate-pulse' />
      <div className='mt-5 h-10 w-2/3 rounded-xl bg-white/10 animate-pulse' />
      <div className='mt-4 h-4 w-full max-w-xl rounded-md bg-white/10 animate-pulse' />
      <div className='mt-2 h-4 w-1/3 rounded-md bg-white/10 animate-pulse' />
    </BannerShell>
  )
}

export default PageBanner;
