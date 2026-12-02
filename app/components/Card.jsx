import React from 'react';

import FadeInTransition from './transitions/FadeInTransition.jsx';
import { BodyText, cn, DetailsText, Divider, PageHeader, Surface } from './ui/index.js';

function Card({body, bodyTitle, bodySubTitle, className, onClick, subTitle, title}) {
  return (
    <FadeInTransition>
      <Surface className={cn('group relative flex h-tile-h w-tile-w shrink-0 snap-start flex-col overflow-hidden p-0', className)} onClick={onClick}>
        <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-brand via-violet-500 to-sky-400" />
        <div className="flex min-h-0 flex-1 flex-col items-start p-5 pt-4 [&>*]:shrink-0">
          {bodyTitle && <span className="eyebrow mb-1 line-clamp-1 text-brand">{bodyTitle}</span>}
          <PageHeader className="m-0 line-clamp-2 pb-0.5 text-xl leading-snug transition-colors group-hover:text-brand">{title}</PageHeader>
          {bodySubTitle && <DetailsText className="overflow-hidden">{bodySubTitle}</DetailsText>}
          {subTitle && <DetailsText className="mt-1 overflow-hidden">{subTitle}</DetailsText>}
          <Divider className="mt-3" />
          <div className="!shrink flex min-h-0 w-full flex-1 flex-col items-start overflow-hidden pt-3">
            <BodyText className="text-[13px] text-muted">{body}</BodyText>
          </div>
        </div>
      </Surface>
    </FadeInTransition>
  )
}

export default Card;
