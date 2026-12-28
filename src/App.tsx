import { useState } from 'react';
import { CommentCard } from './components/CommentCard';
import { CommentForm } from './components/CommentForm';
import { ReplyThread } from './components/ReplyThread';
import { currentUser, initialComments } from './data/initialData';
import { formatRelativeTime } from './utils/formatRelativeTime';
import type { Comment, Reply } from './types/comment';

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

  function updateComment(
    commentId: string,
    updater: (comment: Comment) => Comment,
  ) {
    setComments((prev) =>
      prev.map((comment) =>
        comment.id === commentId ? updater(comment) : comment,
      ),
    );
  }

  function updateReply(
    commentId: string,
    replyId: string,
    updater: (reply: Reply) => Reply,
  ) {
    updateComment(commentId, (comment) => ({
      ...comment,
      replies: comment.replies.map((reply) =>
        reply.id === replyId ? updater(reply) : reply,
      ),
    }));
  }

  function handleUpvoteComment(commentId: string) {
    updateComment(commentId, (comment) => ({
      ...comment,
      score: comment.score + 1,
    }));
  }

  function handleDownvoteComment(commentId: string) {
    updateComment(commentId, (comment) => ({
      ...comment,
      score: comment.score - 1,
    }));
  }

  function handleUpvoteReply(commentId: string, replyId: string) {
    updateReply(commentId, replyId, (reply) => ({
      ...reply,
      score: reply.score + 1,
    }));
  }

  function handleDownvoteReply(commentId: string, replyId: string) {
    updateReply(commentId, replyId, (reply) => ({
      ...reply,
      score: reply.score - 1,
    }));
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
                onUpvote={() => handleUpvoteComment(comment.id)}
                onDownvote={() => handleDownvoteComment(comment.id)}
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
                      onUpvote={() => handleUpvoteReply(comment.id, reply.id)}
                      onDownvote={() =>
                        handleDownvoteReply(comment.id, reply.id)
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
