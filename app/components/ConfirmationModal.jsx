import React from 'react';
import Button from './Button.jsx';
import { Divider, Surface } from './ui/index.js';


function ConfirmationModal({ isLoading, label, onCancel, onConfirm }) {

  return (
    <div className="min-h-screen min-w-[100vw] h-full w-full fixed top-0 left-0 bg-black/40" onClick={onCancel}>
      <Surface className="border-0">
        <div className="bg-white flex flex-col items-start" onClick={(e) => e.stopPropagation()}>
          <div className="flex flex-col bg-white rounded-md h-full w-full overflow-hidden pt-2 text-ellipsis whitespace-nowrap items-center">
            {label}
            <Divider />
            <div className="mt-5">
              <Button onClick={onCancel} label="Cancel" isDisabled={isLoading} />
              <Button onClick={onConfirm} label="Delete" isDisabled={isLoading} isLoading={isLoading} />
            </div>
          </div>
        </div>
      </Surface>
    </div>

  )

}

export default ConfirmationModal;
