export interface TransportOption {
  vehicle: string;
  icon: string;
  cost: number;
}

export interface Place {
  id: string;
  name: string;
  description: string;
  image: string;
  famousFood: string[];
  hotels: Hotel[];
  transportOptions: TransportOption[];
  transportCost: number;
  foodCost: number;
  stayCost: number;
  totalCost: number;
  type: 'tourism' | 'religious';
  state?: string;
  rating?: number;
}

export interface Hotel {
  name: string;
  pricePerNight: number;
  rating: number;
}

export interface UserPost {
  id: string;
  userName: string;
  userAvatar: string;
  placeName: string;
  content: string;
  image?: string;
  type: 'post' | 'reel' | 'review';
  likes: number;
  comments: number;
  createdAt: string;
}

export interface WhitelistItem extends Place {
  addedAt: string;
}

export interface TripPlan {
  budget?: number;
  numberOfDays?: number;
  numberOfPeople: number;
  startDate: string;
  endDate: string;
  destination?: string;
}

export interface User {
  email: string;
  location: string;
}
