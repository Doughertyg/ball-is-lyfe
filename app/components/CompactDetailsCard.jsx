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
    <Surface className="shadow-[0_0_10px_rgba(0,0,0,0.07)] mt-1 mb-0 mr-1 ml-0" isDisabled={isDisabled}>
      <div className="flex justify-between overflow-auto items-center">
        {picture && (
          <Avatar src={picture} />
        )}
        <div className="flex justify-center overflow-auto flex-col">
          <DetailsText className="overflow-hidden">
            <SectionHeading className="mt-0 mb-1 mx-0">
              {title}
            </SectionHeading>
          </DetailsText>
          <DetailsText className="overflow-hidden">{subTitle}</DetailsText>
          {details?.length > 0 && (
            <div className="flex justify-start overflow-hidden">
              <ul className="ml-[1em] mt-1 list-[circle]">
                {details?.map((detail, idx) => {
                  return (
                    <li key={idx}><DetailsText className="overflow-hidden" key={idx}>{detail}</DetailsText></li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>
        {onClose && !isDisabled && <Icon icon="close" margin="4px 4px 4px 32px" onClick={onClose} />}
        {onEdit && <Icon fill="dimgrey" icon="edit" margin="4px 4px 4px 32px" onClick={onEdit} />}
      </div>
    </Surface>
  )
}

export default CompactDetailsCard;
