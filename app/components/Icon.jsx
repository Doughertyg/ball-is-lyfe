import React from 'react';
import Comment from '../icons/comment.svg';
import Comments from '../icons/comments.svg';
import Heart from '../icons/heart.svg';
import Message from '../icons/message.svg';
import Pencil from '../icons/pencil.svg'
import Plus from '../icons/plus.svg'
import PlusRound from '../icons/plusround.svg';
import Circle from '../icons/circle.svg';
import Check from '../icons/checkcircle.svg';
import CheckFilled from '../icons/checkcirclefilled.svg';
import Close from '../icons/close.svg';
import Trash from '../icons/trash.svg';

function SvgComponent({ icon, ...rest }) {
  switch (icon) {
    case 'check':
      return <Check {...rest} />
    case 'checkFilled':
      return <CheckFilled {...rest} />
    case 'circle':
      return <Circle {...rest} />
    case 'close':
      return <Close {...rest} />
    case 'comment':
      return <Comment {...rest} />
    case 'comments':
      return <Comments {...rest} />
    case 'edit':
      return <Pencil {...rest} />
    case 'heart':
      return <Heart {...rest} />
    case 'info':
      return <Comments {...rest} />
    case 'message':
      return <Message {...rest} />
    case 'plus':
      return <PlusRound {...rest} />
    case 'trash':
      return <Trash {...rest} />
  }
}

// Default size/margin/fill come from Tailwind classes; explicit props
// (arbitrary CSS values from callers) override them via inline style.
function IconSVG({ fill, height, margin, width, children }) {
  return (
    <svg
      className="h-5 w-5 m-1.5 fill-slate-700"
      style={{ fill, height, margin, width }}>
      {children}
    </svg>
  )
}

function Icon({ borderRadius, fill, height, icon, margin, onClick, width}) {
  return (
    onClick != null ? (
      <div
        className={`cursor-pointer flex items-center justify-center rounded-xl border border-line bg-white shadow-sm transition-all hover:border-brand-ring hover:bg-brand-soft [&_svg]:hover:fill-brand ${borderRadius === '50%' ? 'rounded-full' : ''}`}
        style={borderRadius != null && borderRadius !== '50%' ? { borderRadius } : undefined}
        onClick={onClick}>
        <IconSVG fill={fill} height={height} margin={margin} width={width}>
          <SvgComponent icon={icon} />
        </IconSVG>
      </div>
    ) : (
      <IconSVG fill={fill} height={height} width={width}>
        <SvgComponent icon={icon} />
      </IconSVG>
    )
  )
}

export default Icon;
