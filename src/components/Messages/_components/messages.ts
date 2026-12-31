export interface ISendMessage {
  content: string;
  chatId: string;
  files?: {
    url: string;
    type: string;
  }[];
}
