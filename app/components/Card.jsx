import React from 'react';

import FadeInTransition from './transitions/FadeInTransition.jsx';
import { BodyText, cn, DetailsText, Divider, PageHeader, SectionHeading, Surface } from './ui/index.js';

function Card({body, bodyTitle, bodySubTitle, className, onClick, subTitle, title}) {
  return (
    <FadeInTransition>
      <Surface className={cn('shadow-card h-tile-h w-tile-w', className)} onClick={onClick}>
        <div className="bg-surface flex flex-col items-start">
          <PageHeader className="m-0">{title}</PageHeader>
          {bodyTitle && <DetailsText className="overflow-hidden"><SectionHeading>{bodyTitle}</SectionHeading></DetailsText>}
          {bodySubTitle && <DetailsText className="overflow-hidden mb-1">{bodySubTitle}</DetailsText>}
          <DetailsText className="overflow-hidden">{subTitle}</DetailsText>
          <Divider />
          <div className="flex flex-col bg-surface rounded-md h-full w-full overflow-hidden pt-2 text-ellipsis whitespace-nowrap items-start">
            <BodyText>{body}</BodyText>
          </div>
        </div>
      </Surface>
    </FadeInTransition>
  )
}

export default Card;
