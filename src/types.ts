export interface EntourageMember {
  role?: string;
  names: string[];
}

export interface EntourageCategory {
  title: string;
  members: {
    role?: string;
    name: string;
  }[];
}

export interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  align?: 'left' | 'right';
}

export interface VenueDetail {
  id: string;
  type: 'Ceremony' | 'Reception';
  name: string;
  address: string;
  description: string;
  image: string;
  googleMapsUrl: string;
  wazeUrl?: string;
  privateVehicle: {
    routes: string;
    parking: string;
    note: string;
  };
  commute: {
    dropoff: string;
    lastLeg: string;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RsvpSubmission {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  attendance: 'attending' | 'declining';
  guestCount: number;
  companionName?: string;
  dietaryRestrictions?: string;
  message?: string;
  submittedAt: string;
}
