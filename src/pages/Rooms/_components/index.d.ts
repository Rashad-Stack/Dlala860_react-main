export interface IFeaturedCard {
  id: string;
  name: string;
  type: string;
  topic?: string;
  description?: string;
  category: string;
  members: {
    count: string;
    avatars?: string[]; // Array of member profile images shown in the UI
  }; // Action text for the button, e.g., "Join Room"
}
