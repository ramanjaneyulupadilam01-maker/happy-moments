export type EventType =
  | 'marriage'
  | 'birthday'
  | 'engagement'
  | 'gender-reveal'
  | 'baby-shower'
  | 'first-birthday'
  | 'cradle-ceremony'
  | 'housewarming'
  | 'anniversary'
  | 'other';

export type RSVPStatus = 'will-attend' | 'tentative' | 'declined' | 'no-response';

export interface EventDetails {
  id?: string;
  eventName: string;
  organizerName: string;
  firstName?: string;
  lastName?: string;
  expectedGuests?: string;
  hosts: string[];
  venue: string;
  date: string;
  time: string;
  notes?: string;
  eventType: EventType;
  customEventType?: string;
  templateId?: string;
  createdAt?: string;
  status?: 'upcoming' | 'past';
}

export interface Guest {
  id: string;
  name: string;
  phone: string;
  status: RSVPStatus;
  addedAt: string;
  foodPreference?: string;
}

export interface Template {
  id: string;
  name: string;
  preview: string;
  eventTypes: EventType[];
  style: string;
}

export interface ReminderSettings {
  enabled: boolean;
  daysBefore: {
    tentative: number;
    willAttend: number;
  };
}

export interface GiftItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  eventTypes: EventType[];
}

export interface RegistryItem {
  id: string;
  giftId: string;
  quantity: number;
  purchased: number;
}

