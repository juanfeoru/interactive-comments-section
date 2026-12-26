import { useState } from 'react';
import { CommentCard } from './components/CommentCard';
import { CommentForm } from './components/CommentForm';
import { DeleteModal } from './components/DeleteModal';
import { ReplyThread } from './components/ReplyThread';

const avatars = {
  amyrobson: '/images/avatars/image-amyrobson.webp',
  maxblagun: '/images/avatars/image-maxblagun.webp',
  ramsesmiron: '/images/avatars/image-ramsesmiron.webp',
  juliusomo: '/images/avatars/image-juliusomo.webp',
} as const;

const juliusomoContent =
  "I couldn't agree more with this. Everything moves so fast and it always seems like everyone knows the newest library/framework. But the fundamentals are what stay constant.";

// Temporary static preview for the visual stage.
// This state only exists to try the components; it will be replaced when
// the real data and logic are connected.
function App() {
  const [newComment, setNewComment] = useState('');
  const [replyDraft, setReplyDraft] = useState('@amyrobson, ');
  const [editDraft, setEditDraft] = useState(juliusomoContent);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const openDeleteModal = () => setIsDeleteModalOpen(true);
  const closeDeleteModal = () => setIsDeleteModalOpen(false);

  return (
    <main className="min-h-screen px-4 py-4 md:py-16">
      <div className="mx-auto w-full max-w-[730px] space-y-4 md:space-y-5">
        <CommentCard
          username="amyrobson"
          avatarSrc={avatars.amyrobson}
          createdAtLabel="1 month ago"
          score={12}
          content="Impressive! Though it seems the drag feature could be improved. But overall it looks incredible. You've nailed the design and the responsiveness at various breakpoints works really well."
        />

        <div>
          <CommentCard
            username="maxblagun"
            avatarSrc={avatars.maxblagun}
            createdAtLabel="2 weeks ago"
            score={5}
            content="Woah, your project looks awesome! How long have you been coding for? I'm still new, but think I want to dive into React as well soon. Perhaps you can give me an insight on where I can learn React? Thanks!"
          />
          <ReplyThread>
            <CommentCard
              username="ramsesmiron"
              avatarSrc={avatars.ramsesmiron}
              createdAtLabel="1 week ago"
              score={4}
              replyingTo="maxblagun"
              content="If you're still new, I'd recommend focusing on the fundamentals of HTML, CSS, and JS before considering React. It's very tempting to jump ahead but lay a solid foundation first."
            />
            <CommentCard
              username="juliusomo"
              avatarSrc={avatars.juliusomo}
              createdAtLabel="2 days ago"
              score={2}
              replyingTo="ramsesmiron"
              content={juliusomoContent}
              isCurrentUser
              onDelete={openDeleteModal}
            />
          </ReplyThread>
        </div>

        <CommentForm
          variant="create"
          value={newComment}
          onChange={setNewComment}
          onSubmit={() => {}}
          avatarSrc={avatars.juliusomo}
        />

        {/* Temporary preview of the reply and edit states. */}
        <section
          aria-label="Temporary visual states preview"
          className="space-y-4 rounded-lg border border-dashed border-grey-100 p-4 md:space-y-5 md:p-6"
        >
          <p className="text-sm font-medium">
            Temporary preview: reply and edit states
          </p>

          <ReplyThread>
            <CommentForm
              variant="reply"
              value={replyDraft}
              onChange={setReplyDraft}
              onSubmit={() => {}}
              avatarSrc={avatars.juliusomo}
            />
          </ReplyThread>

          <CommentCard
            username="juliusomo"
            avatarSrc={avatars.juliusomo}
            createdAtLabel="2 days ago"
            score={2}
            replyingTo="ramsesmiron"
            content={juliusomoContent}
            isCurrentUser
            onDelete={openDeleteModal}
            editForm={
              <CommentForm
                variant="edit"
                value={editDraft}
                onChange={setEditDraft}
                onSubmit={() => {}}
              />
            }
          />
        </section>
      </div>

      <DeleteModal
        isOpen={isDeleteModalOpen}
        onCancel={closeDeleteModal}
        onConfirm={closeDeleteModal}
      />
    </main>
  );
}

export default App;
