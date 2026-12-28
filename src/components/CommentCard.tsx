import type { ReactNode } from 'react';
import { DeleteIcon, EditIcon, ReplyIcon } from './icons';
import { VoteControl } from './VoteControl';

export interface CommentCardProps {
  username: string;
  avatarSrc: string;
  createdAtLabel: string;
  content: string;
  score: number;
  isCurrentUser?: boolean;
  replyingTo?: string;
  /** When provided, it replaces the comment text (used for editing). */
  editForm?: ReactNode;
  onReply?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onUpvote?: () => void;
  onDownvote?: () => void;
}

const actionButtonClasses =
  'inline-flex cursor-pointer items-center gap-2 rounded-sm text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600';

export function CommentCard({
  username,
  avatarSrc,
  createdAtLabel,
  content,
  score,
  isCurrentUser = false,
  replyingTo,
  editForm,
  onReply,
  onEdit,
  onDelete,
  onUpvote,
  onDownvote,
}: CommentCardProps) {
  return (
    <article
      aria-label={`Comment by ${username}`}
      className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-3 rounded-lg bg-white p-4 md:grid-cols-[auto_1fr_auto] md:gap-x-6 md:gap-y-4 md:p-6"
    >
      <div className="col-span-2 col-start-1 row-start-1 flex min-w-0 items-center gap-3 md:col-span-1 md:col-start-2 md:gap-4">
        <img src={avatarSrc} alt="" className="size-8 shrink-0 rounded-full" />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:gap-x-4">
          <span className="inline-flex items-center gap-2 font-bold text-grey-800">
            {username}
            {isCurrentUser && (
              <span className="rounded-sm bg-purple-600 px-1.5 py-0.5 text-xs leading-none font-medium text-white">
                you
              </span>
            )}
          </span>
          <span>{createdAtLabel}</span>
        </div>
      </div>

      <div className="col-span-2 col-start-1 row-start-2 min-w-0 md:col-span-2 md:col-start-2">
        {editForm ?? (
          <p className="text-base leading-6 wrap-break-word whitespace-pre-line">
            {replyingTo && (
              <span className="font-medium text-purple-600">
                @{replyingTo}{' '}
              </span>
            )}
            {content}
          </p>
        )}
      </div>

      {/* On mobile this wrapper is a wrapping row; on desktop it becomes part
          of the card grid so the vote control sits in its own column. */}
      <div className="col-span-2 col-start-1 row-start-3 flex flex-wrap items-center gap-x-3 gap-y-2 md:contents">
        <div className="shrink-0 md:col-start-1 md:row-span-2 md:row-start-1">
          <VoteControl
            score={score}
            onUpvote={onUpvote}
            onDownvote={onDownvote}
            label={`${username}'s comment`}
          />
        </div>

        <div className="ml-auto flex items-center gap-3 md:col-start-3 md:row-start-1 md:ml-0 md:gap-4 md:self-center">
          {isCurrentUser ? (
            <>
              <button
                type="button"
                onClick={onDelete}
                className={`${actionButtonClasses} text-pink-400 hover:text-pink-200`}
              >
                <DeleteIcon />
                Delete
              </button>
              <button
                type="button"
                onClick={onEdit}
                className={`${actionButtonClasses} text-purple-600 hover:text-purple-200`}
              >
                <EditIcon />
                Edit
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onReply}
              className={`${actionButtonClasses} text-purple-600 hover:text-purple-200`}
            >
              <ReplyIcon />
              Reply
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
