export interface IParticipant {
  userId: string;
  sessionId: string;
  publishedTracks: string[];
  trackLookupPrefix: string;
  connectionQuality: number;
  isSpeaking: boolean;
  isDominantSpeaker: boolean;
  audioLevel: number;
  name: string;
  image: string;
  roles: string[];
  source: number;
  joinedAt: {
    seconds: string;
    nanos: number;
  };
  viewportVisibilityState: {
    videoTrack: string;
    screenShareTrack: string;
  };
}

export interface IMessage {
  id: number;
  name: string;
  avatar: string;
  message: string;
  time: string;
}
