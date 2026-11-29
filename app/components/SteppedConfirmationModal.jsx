import React, {useState} from 'react';
import { getLegacyButtonClasses } from './Button.jsx';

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
    <div className="min-h-screen min-w-[100vw] h-full w-full fixed top-0 left-0 bg-black/40" onClick={onCancel}>
      <div className="flex items-center justify-center h-screen w-screen absolute">
        <div className="max-w-none bg-white border border-black/10 rounded-md p-4 m-0 shadow-[0_0_5px_5px_rgba(0,0,0,0.1)]">
          <div className="bg-white flex flex-col items-start" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-col bg-white rounded-md h-full w-full overflow-hidden pt-2 text-ellipsis whitespace-nowrap items-center">
              <div className="flex justify-center overflow-auto items-center flex-col">
                {step.title && <div className="text-base font-semibold m-0">{step.title}</div>}
                <div className="text-xs font-light text-[#696969] overflow-visible mb-[10px]"><div className="text-base font-semibold m-0">{step.text}</div></div>
                <div className="flex justify-end overflow-auto w-full">
                  {step.preventNext == null && <button {...getLegacyButtonClasses({ secondary: true })} onClick={onBackOrCancel}>{stepIdx > 0 ? 'Back' : 'Cancel'}</button>}
                  <button {...getLegacyButtonClasses({ primary: true })} onClick={onNext}>{nextLabel}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SteppedConfirmationModal;
