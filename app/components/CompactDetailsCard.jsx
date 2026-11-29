import React from 'react';
import Icon from './Icon.jsx';
import { Avatar, DetailsText, SectionHeading, Surface } from './ui/index.js';

/**
 * Component for showing a compact display card of details
 * 
 *  ,------------------------------------.
 *  |  TITLE                      ,---,  |
 *  |  Subtitle                  | \_/ | |
 *  |   (details)                | /`\ | |
 *  |   (details)                 `----` |
 *  `------------------------------------`
 */
const CompactDetailsCard = ({
  details, // Array of strings
  isDisabled,
  onClose,
  onEdit,
  picture,
  subTitle,
  title,
}) => {
  return (
    <Surface className="mt-1 mb-2 mr-2 ml-0 min-w-[220px] p-4" isDisabled={isDisabled}>
      <div className="flex justify-between overflow-auto items-center gap-3">
        {picture && (
          <Avatar src={picture} />
        )}
        <div className="flex justify-center overflow-auto flex-col">
          <SectionHeading className="mt-0 mb-0.5 mx-0">
            {title}
          </SectionHeading>
          <DetailsText className="overflow-hidden">{subTitle}</DetailsText>
          {details?.length > 0 && (
            <div className="flex justify-start overflow-hidden">
              <ul className="mt-2 space-y-0.5">
                {details?.map((detail, idx) => {
                  return (
                    <li className="flex items-center gap-2" key={idx}><span className="h-1.5 w-1.5 rounded-full bg-brand/60" /><DetailsText className="overflow-hidden text-slate-600">{detail}</DetailsText></li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>
        {onClose && !isDisabled && <Icon icon="close" onClick={onClose} />}
        {onEdit && <Icon fill="dimgrey" icon="edit" onClick={onEdit} />}
      </div>
    </Surface>
  )
}

export default CompactDetailsCard;
