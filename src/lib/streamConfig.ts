import { StreamChat } from 'stream-chat';

// Get API key from environment variables
export const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY || '';

// Initialize Stream Chat client (singleton pattern)
// This ensures we only create ONE instance throughout the app
let chatClient: StreamChat | null = null;

export const getStreamClient = () => {
  // If client doesn't exist AND we have API key, create it
  if (!chatClient && STREAM_API_KEY) {
    chatClient = StreamChat.getInstance(STREAM_API_KEY);
  }
  return chatClient;
};

// AI Coach configuration
export const AI_COACH_CONFIG = {
  channelType: 'messaging',          // Type of channel
  channelId: 'ai-coach-channel',     // Unique ID for this chat
  botUserId: 'ai-coach-bot',         // Bot's user ID
  botName: 'AI Coach',               // Display name
  botImage: 'https://i.pravatar.cc/150?img=68', // Bot avatar
};
