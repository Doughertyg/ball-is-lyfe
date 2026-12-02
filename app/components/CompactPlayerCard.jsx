import React from 'react';
import Icon from './Icon.jsx';
import { Avatar, BodyText, DetailsText, Surface } from './ui/index.js';

const CompactPlayerCard = ({
  picture,
  name,
  onClick,
  subLabel
}) => {
  return (
    <Surface className="mt-1 mb-1 mr-2 ml-0 rounded-2xl px-3 py-2.5">
      <div className="flex justify-start overflow-auto items-center">
        {picture && (
          <Avatar src={picture} />
        )}
        <div className="flex justify-center overflow-auto flex-col grow">
          <BodyText className="mb-1">
            {name}
          </BodyText>
          <DetailsText>{subLabel}</DetailsText>
        </div>
        <Icon icon="close" onClick={onClick} />
      </div>
    </Surface>
  )
};

export default CompactPlayerCard;
