import React from 'react';
import { ButtonTW } from './Button.jsx';
import { Divider, Modal, ModalActions } from './ui/index.js';

function ConfirmationModal({ isLoading, label, onCancel, onConfirm }) {
  return (
    <Modal onClose={onCancel}>
      <div className="pt-2 whitespace-nowrap">{label}</div>
      <Divider />
      <ModalActions className="justify-center mt-5">
        <ButtonTW variant="outline" onClick={onCancel} label="Cancel" isDisabled={isLoading} />
        <ButtonTW variant="outline" onClick={onConfirm} label="Delete" isDisabled={isLoading} isLoading={isLoading} />
      </ModalActions>
    </Modal>
  )
}

export default ConfirmationModal;
