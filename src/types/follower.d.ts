export interface TFollower {
  id: string;
  status: "ACCEPTED" | "PENDING" | "REJECTED";
  friend: {
    id: string;
    email: string;
    username: string;
    name: string;
    avatarUrl: string;
  };
}
