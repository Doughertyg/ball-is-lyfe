import React, {useState} from 'react';
import { ButtonTW } from './Button.jsx';
import { DetailsText, Modal, ModalActions, SectionHeading } from './ui/index.js';

/**
 * Stepped confirmation modal can show 1 or more prompts
 * with configurable next and cancel.
 * 
 * cancel steps back when the modal is beyond the first step
 * if the modal is on the first step the cancel button calls the onCancel prop
 * 
 * the next button displays the nextLabel and calls the onNext
 * callback and increments the step to the next step
 * 
 * ,-----------------------------------------,
 * |             Prompt Title                |
 * |     Prompt question or description      |
 * | ,------------,           ,------------, |
 * | |   Cancel   |           |    Next    | |
 * | '------------'           '------------' |
 * '-----------------------------------------'
 * 
 * @param steps Array
 * [{
 *   title: prompt title,
 *   text: prompt text,
 *   onNext: on next callback,
 *   nextLabel: next button label text,
 *   preventNext: boolean to prevent going to next
 * }]
 * 
 *
 */
const SteppedConfirmationModal = ({ steps, onCancel, onSubmit }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const step = steps[stepIdx];

  const onBackOrCancel = () => {
    if (stepIdx > 0) {
      setStepIdx(stepIdx - 1);
    } else {
      onCancel();
    }
  }

  const onNext = () => {
    if (step.preventNext) {
      step.onNext?.();
    } else if (stepIdx < steps.length - 1) {
      setStepIdx(stepIdx + 1);
    } else {
      onSubmit?.();
    }
  }

  const nextLabel = step.preventNext ?
    (step.nextLabel ?? 'Done') :
    stepIdx < steps.length - 1 ?
      'Next' :
      'Confirm';

  return (
    <Modal onClose={onCancel}>
      <div className="flex flex-col items-center pt-2 whitespace-nowrap">
        {step.title && <SectionHeading>{step.title}</SectionHeading>}
        <DetailsText className="overflow-visible mb-2.5"><SectionHeading>{step.text}</SectionHeading></DetailsText>
        <ModalActions className="mt-0">
          {step.preventNext == null && <ButtonTW variant="secondary" label={stepIdx > 0 ? 'Back' : 'Cancel'} onClick={onBackOrCancel} />}
          <ButtonTW variant="primary" label={nextLabel} onClick={onNext} />
        </ModalActions>
      </div>
    </Modal>
  )
}

export default SteppedConfirmationModal;
