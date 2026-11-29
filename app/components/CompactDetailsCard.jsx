import React from 'react';
import Icon from './Icon.jsx';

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
    <div className={`max-w-[400px] ${isDisabled ? 'bg-[lightgrey]' : 'bg-white'} border border-black/10 rounded-lg p-4 shadow-[0_0_10px_rgba(0,0,0,0.07)] mt-1 mb-0 mr-1 ml-0`}>
      <div className="flex justify-between overflow-auto items-center">
        {picture && (
          <img className="rounded-full h-8 w-8 m-1" referrerPolicy="no-referrer" src={picture} />
        )}
        <div className="flex justify-center overflow-auto flex-col">
          <div className="text-xs font-light text-[#696969] overflow-hidden">
            <div className="text-base font-semibold mt-0 mb-1 mx-0">
              {title}
            </div>
          </div>
          <div className="text-xs font-light text-[#696969] overflow-hidden">{subTitle}</div>
          {details?.length > 0 && (
            <div className="flex justify-start overflow-hidden">
              <ul className="ml-[1em] mt-1 list-[circle]">
                {details?.map((detail, idx) => {
                  return (
                    <li key={idx}><div className="text-xs font-light text-[#696969] overflow-hidden" key={idx}>{detail}</div></li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>
        {onClose && !isDisabled && <Icon icon="close" margin="4px 4px 4px 32px" onClick={onClose} />}
        {onEdit && <Icon fill="dimgrey" icon="edit" margin="4px 4px 4px 32px" onClick={onEdit} />}
      </div>
    </div>
  )
}

export default CompactDetailsCard;
