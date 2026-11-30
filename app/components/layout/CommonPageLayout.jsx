import React from 'react';
import CommonSectionLayout from './CommonSectionLayout.jsx';
import PageBanner from '../PageBanner.jsx'
import { BrandMark } from '../MenuBar.jsx';

// type Props = {
//   title: string;
//   subTitle?: string;
//   eyebrow?: string | React.ReactElement;
//   description?: string;
//   rightContent?: React.ReactElement;
//   header?: React.ReactElement;     // replaces the banner entirely
//   backLink?: React.ReactElement;   // small link shown above the banner
//   loading?: Boolean;
//   content: Array<{ title, rightContent?, content, layout?: 'row' | 'grid' | 'stack' }>;
// }

/**
 * Common Page layout component
 * ,...........................,
 * |  ╭─────────────────────╮  |
 * |  │ Title        (+)    │  |
 * |  │  desc.              │  |
 * |  ╰─────────────────────╯  |
 * |  ╭ Section 1 ──────────╮  |
 * |  │ [C] [C] [C]         │  |
 * |  ╰─────────────────────╯  |
 * |  ╭ Section 2 ──────────╮  |
 * :,,,,,,,,,,,,,,,,,,,,,,,,,,,:
 */
const CommonPageLayout = ({
  backLink,
  title,
  subTitle,
  eyebrow,
  description,
  header,
  loading,
  rightContent,
  content
}) => {
  return (
    <div className='flex min-h-full w-full flex-col bg-canvas'>
      <main className='mx-auto flex w-full max-w-full flex-1 flex-col gap-6 px-4 py-6 sm:py-10'>
        {backLink}
        {header}
        {!header && title && (
          <PageBanner
            title={title}
            eyebrow={eyebrow}
            subTitle={subTitle}
            description={description}
            loading={loading}
            rightContent={rightContent}
          />
        )}
        {content.map((section, idx) => (
          <CommonSectionLayout
            key={idx}
            layout={section.layout}
            rightComponent={section.rightContent}
            subTitle={section.subTitle}
            title={section.title}>
            {section.content}
          </CommonSectionLayout>
        ))}
      </main>
      <footer className='mt-8 border-t border-line bg-white'>
        <div className='mx-auto flex max-w-full flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between'>
          <div className='flex items-center gap-3'>
            <BrandMark className='h-9 w-9 text-[10px]' />
            <div className='flex flex-col leading-tight'>
              <span className='font-display text-sm font-extrabold uppercase tracking-tight text-ink'>Rec League Nation</span>
              <span className='text-[11px] text-muted'>recleaguenation.com · Community Recreational Sports Platform</span>
            </div>
          </div>
          <div className='flex flex-wrap gap-2'>
            <span className='chip bg-brand-soft text-brand'>Custom scoring</span>
            <span className='chip bg-slate-100 text-slate-600'>Member approvals</span>
            <span className='chip bg-brand-soft text-brand'>Live scoring</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default CommonPageLayout;
