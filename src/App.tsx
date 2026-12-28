import { Fragment, useEffect, useState } from 'react';
import { CommentCard } from './components/CommentCard';
import { CommentForm } from './components/CommentForm';
import { ReplyThread } from './components/ReplyThread';
import { currentUser } from './data/initialData';
import { formatRelativeTime } from './utils/formatRelativeTime';
import type { Comment, Reply } from './types/comment';
import { DeleteModal } from './components/DeleteModal';
import { loadComments, saveComments } from './utils/commentStorage';

interface ReplyTarget {
  commentId: string;
  replyId?: string;
  username: string;
}

interface EditTarget {
  commentId: string;
  replyId?: string;
}

interface DeleteTarget {
  commentId: string;
  replyId?: string;
}

function App() {
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState<Comment[]>(() => loadComments());
  const [replyTarget, setReplyTarget] = useState<ReplyTarget | null>(null);
  const [replyDraft, setReplyDraft] = useState('');
  const [editTarget, setEditTarget] = useState<EditTarget | null>(null);
  const [editDraft, setEditDraft] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);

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

  function handleAddReply() {
    if (!replyDraft.trim() || !replyTarget) return;

    const createdReply: Reply = {
      id: crypto.randomUUID(),
      content: replyDraft.trim(),
      createdAt: Date.now(),
      score: 0,
      user: currentUser,
      replyingTo: replyTarget.username,
    };

    updateComment(replyTarget.commentId, (comment) => ({
      ...comment,
      replies: [...comment.replies, createdReply],
    }));

    setReplyDraft('');
    setReplyTarget(null);
  }

  function handleReplyClick(target: ReplyTarget) {
    setReplyTarget((prev) =>
      prev &&
      prev.commentId === target.commentId &&
      prev.replyId === target.replyId
        ? null
        : target,
    );
    setReplyDraft('');
  }

  function handleSaveEdit() {
    if (!editTarget || !editDraft.trim()) return;

    const content = editDraft.trim();

    if (editTarget.replyId === undefined) {
      updateComment(editTarget.commentId, (comment) => ({
        ...comment,
        content,
      }));
    } else {
      updateReply(editTarget.commentId, editTarget.replyId, (reply) => ({
        ...reply,
        content,
      }));
    }

    setEditTarget(null);
    setEditDraft('');
  }

  function handleEditClick(target: EditTarget, content: string) {
    const isSame =
      editTarget?.commentId === target.commentId &&
      editTarget?.replyId === target.replyId;

    if (isSame) {
      setEditTarget(null);
      setEditDraft('');
      return;
    }

    setEditTarget(target);
    setEditDraft(content);
  }

  function handleDeleteConfirm() {
    if (deleteTarget === null) return;

    if (deleteTarget.replyId === undefined) {
      setComments((prevComments) =>
        prevComments.filter((comment) => comment.id !== deleteTarget.commentId),
      );
    } else {
      updateComment(deleteTarget.commentId, (comment) => ({
        ...comment,
        replies: comment.replies.filter(
          (reply) => reply.id !== deleteTarget.replyId,
        ),
      }));
    }

    setDeleteTarget(null);
    setReplyTarget(null);
    setEditTarget(null);
    setReplyDraft('');
    setEditDraft('');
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

  useEffect(() => {
    saveComments(comments);
  }, [comments]);

  const sortedComments = comments.toSorted((a, b) => b.score - a.score);

  return (
    <main className="min-h-screen px-4 py-4 md:py-16">
      <h1 className="sr-only">Interactive comments section</h1>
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
                onReply={() =>
                  handleReplyClick({
                    commentId: comment.id,
                    username: comment.user.username,
                  })
                }
                onEdit={() =>
                  handleEditClick({ commentId: comment.id }, comment.content)
                }
                editForm={
                  editTarget?.commentId === comment.id &&
                  editTarget.replyId === undefined ? (
                    <CommentForm
                      variant="edit"
                      value={editDraft}
                      onChange={setEditDraft}
                      onSubmit={handleSaveEdit}
                      isSubmitDisabled={!editDraft.trim()}
                      autoFocus
                    />
                  ) : undefined
                }
                onDelete={() => setDeleteTarget({ commentId: comment.id })}
              />

              {replyTarget?.commentId === comment.id &&
                replyTarget.replyId === undefined && (
                  <div className="mt-4 md:mt-5">
                    <CommentForm
                      variant="reply"
                      value={replyDraft}
                      onChange={setReplyDraft}
                      onSubmit={handleAddReply}
                      avatarSrc={currentUser.avatar}
                      isSubmitDisabled={!replyDraft.trim()}
                      autoFocus
                    />
                  </div>
                )}

              {sortedReplies.length > 0 && (
                <ReplyThread username={comment.user.username}>
                  {sortedReplies.map((reply) => (
                    <Fragment key={reply.id}>
                      <CommentCard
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
                        onReply={() =>
                          handleReplyClick({
                            commentId: comment.id,
                            username: reply.user.username,
                            replyId: reply.id,
                          })
                        }
                        onEdit={() =>
                          handleEditClick(
                            { commentId: comment.id, replyId: reply.id },
                            reply.content,
                          )
                        }
                        editForm={
                          editTarget?.commentId === comment.id &&
                          editTarget.replyId === reply.id ? (
                            <CommentForm
                              variant="edit"
                              value={editDraft}
                              onChange={setEditDraft}
                              onSubmit={handleSaveEdit}
                              isSubmitDisabled={!editDraft.trim()}
                              autoFocus
                            />
                          ) : undefined
                        }
                        onDelete={() =>
                          setDeleteTarget({
                            commentId: comment.id,
                            replyId: reply.id,
                          })
                        }
                      />

                      {replyTarget?.commentId === comment.id &&
                        replyTarget.replyId === reply.id && (
                          <CommentForm
                            variant="reply"
                            value={replyDraft}
                            onChange={setReplyDraft}
                            onSubmit={handleAddReply}
                            avatarSrc={currentUser.avatar}
                            isSubmitDisabled={!replyDraft.trim()}
                            autoFocus
                          />
                        )}
                    </Fragment>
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

        <DeleteModal
          isOpen={deleteTarget !== null}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleDeleteConfirm}
        />
      </div>
    </main>
  );
}

export default App;
