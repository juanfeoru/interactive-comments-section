import { useState } from 'react';
import { CommentCard } from './components/CommentCard';
import { CommentForm } from './components/CommentForm';
import { ReplyThread } from './components/ReplyThread';
import { currentUser, initialComments } from './data/initialData';
import { formatRelativeTime } from './utils/formatRelativeTime';
import type { Comment } from './types/comment';

function App() {
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState(initialComments);

  function handleAddComment() {
    if (!newComment.trim()) return;

    const createdComment: Comment = {
      id: crypto.randomUUID(),
      content: newComment.trim(),
      createdAt: Date.now(),
      score: 0,
      user: currentUser,
      replies: [],
    };

    setComments((prevComments) => [createdComment, ...prevComments]);

    setNewComment('');
  }

  const sortedComments = comments.toSorted((a, b) => b.score - a.score);

  return (
    <main className="min-h-screen px-4 py-4 md:py-16">
      <div className="mx-auto w-full max-w-182.5 space-y-4 md:space-y-5">
        {sortedComments.map((comment) => {
          const sortedReplies = comment.replies.toSorted(
            (a, b) => a.createdAt - b.createdAt,
          );

          return (
            <div key={comment.id}>
              <CommentCard
                username={comment.user.username}
                avatarSrc={comment.user.avatar}
                createdAtLabel={formatRelativeTime(comment.createdAt)}
                score={comment.score}
                content={comment.content}
                isCurrentUser={comment.user.username === currentUser.username}
              />

              {sortedReplies.length > 0 && (
                <ReplyThread>
                  {sortedReplies.map((reply) => (
                    <CommentCard
                      key={reply.id}
                      username={reply.user.username}
                      avatarSrc={reply.user.avatar}
                      createdAtLabel={formatRelativeTime(reply.createdAt)}
                      score={reply.score}
                      content={reply.content}
                      replyingTo={reply.replyingTo}
                      isCurrentUser={
                        reply.user.username === currentUser.username
                      }
                    />
                  ))}
                </ReplyThread>
              )}
            </div>
          );
        })}

        <CommentForm
          variant="create"
          value={newComment}
          onChange={setNewComment}
          onSubmit={handleAddComment}
          avatarSrc={currentUser.avatar}
          isSubmitDisabled={!newComment.trim()}
        />
      </div>
    </main>
  );
}

export default App;
