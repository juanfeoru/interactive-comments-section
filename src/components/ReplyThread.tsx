import type { ReactNode } from 'react';

interface ReplyThreadProps {
  children: ReactNode;
}

/** Wraps the replies of a comment with the indentation and vertical line. */
export function ReplyThread({ children }: ReplyThreadProps) {
  return (
    <div className="mt-4 space-y-4 border-l-2 border-grey-100 pl-3 md:mt-5 md:ml-10 md:space-y-5 md:pl-10">
      {children}
    </div>
  );
}
