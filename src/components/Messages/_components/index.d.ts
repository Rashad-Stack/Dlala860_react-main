export interface IMessage {
  id: string;
  name: string;
  avatar: string;
  content: string;
  timestamp: Date;
  unreadCount: number;
}

export interface IChat {
  id: string;
  name: string;
  avatar: string;
  message: string;
  sendByMe: boolean;
  timestamp: Date;
}

export interface MessagesQueryParams {
  chatId: string;
  page?: number;
  limit?: number;
}