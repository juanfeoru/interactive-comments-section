import { MinusIcon, PlusIcon } from './icons';

export interface VoteControlProps {
  score: number;
  onUpvote?: () => void;
  onDownvote?: () => void;
  /** Describes whose comment it is, for the buttons' accessible names. */
  label?: string;
}

const voteButtonClasses =
  'flex size-6 cursor-pointer items-center justify-center rounded text-purple-200 transition-colors hover:text-purple-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600';

export function VoteControl({
  score,
  onUpvote,
  onDownvote,
  label = 'comment',
}: VoteControlProps) {
  return (
    <div className="flex items-center gap-1 rounded-lg bg-grey-50 px-2 py-1.5 md:w-10 md:flex-col md:gap-0 md:px-0 md:py-2">
      <button
        type="button"
        onClick={onUpvote}
        aria-label={`Upvote ${label}`}
        className={voteButtonClasses}
      >
        <PlusIcon />
      </button>
      <span className="min-w-6 text-center text-base leading-6 font-medium text-purple-600">
        {score}
      </span>
      <button
        type="button"
        onClick={onDownvote}
        aria-label={`Downvote ${label}`}
        className={voteButtonClasses}
      >
        <MinusIcon />
      </button>
    </div>
  );
}
