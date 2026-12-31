export interface Participant {
  chatId: string;
  userId: string;
  joinedAt: string;
  isAdmin: boolean;
}

export interface Message {
  id: string;
  type: "direct" | "group";
  name: string;
  photoUrl: string;
  createdAt: string;
  updatedAt: string;
  roomId: string | null;
  participants: Participant[];
}

// User interface for participants
export interface ChatUser {
  id: string;
  username: string;
  avatarUrl: string | null;
  name: string;
}

// Participant interface
export interface ChatParticipant {
  chatId: string;
  userId: string;
  joinedAt: string;
  isAdmin: boolean;
  user: ChatUser;
}

// Message interface
export interface ChatMessage {
  id: string;
  content: string;
  createdAt: string;
  senderId: string;
  receiverId: string;
}

// Conversation interface
export interface ConversationCard {
  id: string;
  type: string;
  name: string | null;
  photoUrl: string | null;
  createdAt: string;
  updatedAt: string;
  roomId: string | null;
  participants: ChatParticipant[];
  messages: ChatMessage[];
  _count: {
    participants: number;
    messages: number;
  };
  sender: ChatUser;
  receiver: ChatUser;
}

export interface ConversationsResponse {
  message: string;
  meta: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  data: Conversation[];
}

export interface CreateChannelDto {
  participantIds: string[];
}

export interface Message {
  id: string;
  content: string;
  createdAt: string;
  senderId: string;
  receiverId: string;
  chatId: string;
  sender: ChatUser;
  isRead: boolean;
}

export interface MessagesResponse {
  message: string;
  meta: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  data: Message[];
}


// 

export type CreateConversationResponse = {
  message: string;
  data: ConversationCard;
};

export type ConversationCard = {
  id: string;
  type: "direct" | "group";
  name: string | null;
  photoUrl: string | null;
  createdAt: string;
  updatedAt: string;
  roomId: string | null;
  participants: Participant[];
};

export type Participant = {
  chatId: string;
  userId: string;
  joinedAt: string;
  isAdmin: boolean;
  user: User;
};

export type User = {
  id: string;
  username: string;
  avatarUrl: string | null;
};