import { useEffect, useId, useRef } from 'react';

export interface DeleteModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
}

const cancelButtonClasses =
  'flex-1 cursor-pointer rounded-lg bg-grey-500 px-2 py-3 text-base font-medium whitespace-nowrap text-white uppercase transition-colors hover:bg-grey-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 md:px-4';

const confirmButtonClasses =
  'flex-1 cursor-pointer rounded-lg bg-pink-400 px-2 py-3 text-base font-medium whitespace-nowrap text-white uppercase transition-colors hover:bg-pink-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 md:px-4';

export function DeleteModal({
  isOpen,
  onCancel,
  onConfirm,
  title = 'Delete comment',
  message = "Are you sure you want to delete this comment? This will remove the comment and can't be undone.",
}: DeleteModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-[400px] rounded-lg bg-white p-0 text-grey-800 backdrop:bg-grey-800/60"
    >
      <div className="p-6 md:p-8">
        <h2 id={titleId} className="text-2xl font-bold text-grey-800">
          {title}
        </h2>
        <p
          id={descriptionId}
          className="mt-4 text-base leading-6 text-grey-500"
        >
          {message}
        </p>
        <div className="mt-6 flex gap-3 md:gap-4">
          <button
            type="button"
            onClick={onCancel}
            className={cancelButtonClasses}
          >
            No, cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={confirmButtonClasses}
          >
            Yes, delete
          </button>
        </div>
      </div>
    </dialog>
  );
}
