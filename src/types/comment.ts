export interface User {
  username: string;
  avatar: string;
}

export interface BaseComment {
  id: string;
  content: string;
  createdAt: number;
  score: number;
  user: User;
}

export interface Comment extends BaseComment {
  replies: Reply[];
}

export interface Reply extends BaseComment {
  replyingTo: string;
}
