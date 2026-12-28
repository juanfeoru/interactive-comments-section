import type { ReactNode } from 'react';

interface ReplyThreadProps {
  children: ReactNode;
  username: string;
}

/** Wraps the replies of a comment with the indentation and vertical line. */
export function ReplyThread({ children, username }: ReplyThreadProps) {
  return (
    <div
      role="group"
      aria-label={`Replies to ${username}`}
      className="mt-4 space-y-4 border-l-2 border-grey-100 pl-3 md:mt-5 md:ml-10 md:space-y-5 md:pl-10"
    >
      {children}
    </div>
  );
}
