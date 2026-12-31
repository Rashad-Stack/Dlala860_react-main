export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  body: string;
  entityType: string | null;
  entityId: string | null;
  data: {
    requester?: {
      id: string;
      name: string;
      email: string;
      username: string;
      avatarUrl: string;
    };

    addressee?: {
      id: string;
      name: string;
      email: string;
      username: string;
      avatarUrl: string;
    };
  } | null;
  readAt: string | null;
  createdAt: string;
}

type NotificationData = {
  notifications: Notification[];
  unreadCount: number;
};
