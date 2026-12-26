import type { Comment, User } from '../types/comment';

export const currentUser: User = {
  username: 'juliusomo',
  avatar: '/images/avatars/image-juliusomo.webp',
};

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export const initialComments: Comment[] = [
  {
    id: '1',
    content:
      "Impressive! Though it seems the drag feature could be improved. But overall it looks incredible. You've nailed the design and the responsiveness at various breakpoints works really well.",
    createdAt: Date.now() - 30 * DAY_IN_MS,
    score: 12,
    user: {
      avatar: '/images/avatars/image-amyrobson.webp',
      username: 'amyrobson',
    },
    replies: [],
  },
  {
    id: '2',
    content:
      "Woah, your project looks awesome! How long have you been coding for? I'm still new, but think I want to dive into React as well soon. Perhaps you can give me an insight on where I can learn React? Thanks!",
    createdAt: Date.now() - 14 * DAY_IN_MS,
    score: 5,
    user: {
      avatar: '/images/avatars/image-maxblagun.webp',
      username: 'maxblagun',
    },
    replies: [
      {
        id: '3',
        content:
          "If you're still new, I'd recommend focusing on the fundamentals of HTML, CSS, and JS before considering React. It's very tempting to jump ahead but lay a solid foundation first.",
        createdAt: Date.now() - 7 * DAY_IN_MS,
        score: 4,
        replyingTo: 'maxblagun',
        user: {
          avatar: '/images/avatars/image-ramsesmiron.webp',
          username: 'ramsesmiron',
        },
      },
      {
        id: '4',
        content:
          "I couldn't agree more with this. Everything moves so fast and it always seems like everyone knows the newest library/framework. But the fundamentals are what stay constant.",
        createdAt: Date.now() - 2 * DAY_IN_MS,
        score: 2,
        replyingTo: 'ramsesmiron',
        user: {
          avatar: '/images/avatars/image-juliusomo.webp',
          username: 'juliusomo',
        },
      },
    ],
  },
];
