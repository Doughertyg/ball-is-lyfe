import React from 'react';
import Button from './Button.jsx';


function ConfirmationModal({ isLoading, label, onCancel, onConfirm }) {

  return (
    <div className="min-h-screen min-w-[100vw] h-full w-full fixed top-0 left-0 bg-black/40" onClick={onCancel}>
      <div className="max-w-[400px] bg-white border-0 rounded-lg p-4 m-0">
        <div className="bg-white flex flex-col items-start" onClick={(e) => e.stopPropagation()}>
          <div className="flex flex-col bg-white rounded-md h-full w-full overflow-hidden pt-2 text-ellipsis whitespace-nowrap items-center">
            {label}
            <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
            <div className="mt-5">
              <Button onClick={onCancel} label="Cancel" isDisabled={isLoading} />
              <Button onClick={onConfirm} label="Delete" isDisabled={isLoading} isLoading={isLoading} />
            </div>
          </div>
        </div>
      </div>
    </div>

  )

}

export default ConfirmationModal;
