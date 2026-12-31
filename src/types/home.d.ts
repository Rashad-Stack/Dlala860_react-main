export interface Plan {
  id: string;
  code: string;
  title: string;
  order:number;
  subtitle: string;
  price: number;
  period: string;
  badge: string;
  second_badge: string;
  features: string[];
  buttonText: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Subscription {
  userId: string;
  planId: string;
  billingCycle: string;
}
