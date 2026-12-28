import { useId } from 'react';
import type { SubmitEvent } from 'react';

export type CommentFormVariant = 'create' | 'reply' | 'edit';

export interface CommentFormProps {
  variant?: CommentFormVariant;
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  /** Used by the create and reply variants. */
  avatarSrc?: string;
  avatarAlt?: string;
  placeholder?: string;
  submitLabel?: string;
  isSubmitDisabled?: boolean;
  autoFocus?: boolean;
}

const variantDefaults: Record<
  CommentFormVariant,
  { label: string; placeholder: string; submitLabel: string }
> = {
  create: {
    label: 'Add a comment',
    placeholder: 'Add a comment...',
    submitLabel: 'Send',
  },
  reply: {
    label: 'Add a reply',
    placeholder: 'Add a reply...',
    submitLabel: 'Reply',
  },
  edit: {
    label: 'Edit comment',
    placeholder: 'Edit your comment...',
    submitLabel: 'Update',
  },
};

const textareaClasses =
  'min-h-24 w-full resize-none rounded-lg border border-grey-400 bg-white px-4 py-3 text-base leading-6 text-grey-800 placeholder:text-grey-500 focus:border-purple-600 focus:ring-2 focus:ring-purple-400 focus:outline-none';

const submitButtonClasses =
  'inline-flex cursor-pointer items-center justify-center rounded-lg bg-purple-600 px-6 py-3 text-base font-medium text-white uppercase transition-colors hover:bg-purple-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 disabled:pointer-events-none disabled:opacity-40';

export function CommentForm({
  variant = 'create',
  value,
  onChange,
  onSubmit,
  avatarSrc,
  avatarAlt = 'Your avatar',
  placeholder,
  submitLabel,
  isSubmitDisabled = false,
  autoFocus = false,
}: CommentFormProps) {
  const textareaId = useId();
  const defaults = variantDefaults[variant];
  const buttonText = submitLabel ?? defaults.submitLabel;

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  function renderTextarea(className = '') {
    return (
      <>
        <label htmlFor={textareaId} className="sr-only">
          {defaults.label}
        </label>
        <textarea
          id={textareaId}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder ?? defaults.placeholder}
          autoFocus={autoFocus}
          rows={3}
          className={`${textareaClasses} ${className}`}
        />
      </>
    );
  }

  if (variant === 'edit') {
    return (
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 md:gap-4">
        {renderTextarea()}
        <button
          type="submit"
          disabled={isSubmitDisabled}
          className={`${submitButtonClasses} self-end`}
        >
          {buttonText}
        </button>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-[auto_1fr] gap-3 rounded-lg bg-white p-4 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-5 md:p-6"
    >
      {avatarSrc && (
        <img
          src={avatarSrc}
          alt={avatarAlt}
          className="col-start-1 row-start-2 size-8 shrink-0 rounded-full md:row-start-1"
        />
      )}
      {renderTextarea(
        'col-span-2 col-start-1 row-start-1 md:col-span-1 md:col-start-2',
      )}
      <button
        type="submit"
        disabled={isSubmitDisabled}
        className={`${submitButtonClasses} col-start-2 row-start-2 justify-self-end md:col-start-3 md:row-start-1`}
      >
        {buttonText}
      </button>
    </form>
  );
}
