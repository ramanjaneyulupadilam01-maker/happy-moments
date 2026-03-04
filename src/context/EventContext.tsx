import React, { createContext, useContext, useState, ReactNode } from 'react';
import { EventDetails, Guest, Template, ReminderSettings } from '../types';

interface EventContextType {
  eventDetails: EventDetails | null;
  guests: Guest[];
  selectedTemplate: Template | null;
  reminders: ReminderSettings;
  setEventDetails: (details: EventDetails) => void;
  addGuest: (guest: Guest) => void;
  updateGuest: (id: string, guest: Partial<Guest>) => void;
  removeGuest: (id: string) => void;
  setSelectedTemplate: (template: Template | null) => void;
  setReminders: (settings: ReminderSettings) => void;
  clearEvent: () => void;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export const EventProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [eventDetails, setEventDetails] = useState<EventDetails | null>(null);
  const [guests, setGuests] = useState<Guest[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [reminders, setReminders] = useState<ReminderSettings>({
    enabled: true,
    daysBefore: {
      tentative: 3,
      willAttend: 1,
    },
  });

  const addGuest = (guest: Guest) => {
    setGuests((prev) => [...prev, guest]);
  };

  const updateGuest = (id: string, updates: Partial<Guest>) => {
    setGuests((prev) =>
      prev.map((guest) => (guest.id === id ? { ...guest, ...updates } : guest))
    );
  };

  const removeGuest = (id: string) => {
    setGuests((prev) => prev.filter((guest) => guest.id !== id));
  };

  const clearEvent = () => {
    setEventDetails(null);
    setGuests([]);
    setSelectedTemplate(null);
  };

  return (
    <EventContext.Provider
      value={{
        eventDetails,
        guests,
        selectedTemplate,
        reminders,
        setEventDetails,
        addGuest,
        updateGuest,
        removeGuest,
        setSelectedTemplate,
        setReminders,
        clearEvent,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEvent = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvent must be used within EventProvider');
  }
  return context;
};

