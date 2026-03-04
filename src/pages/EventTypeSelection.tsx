import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useEvent } from '../context/EventContext';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import ProgressBar from '../components/ProgressBar';
import { EventType } from '../types';

const eventTypes: { id: EventType; name: string; icon: string; color: string }[] = [
  { id: 'gender-reveal', name: 'Gender Reveal', icon: '🎉', color: 'bg-pink-100 text-pink-600 border-pink-200' },
  { id: 'baby-shower', name: 'Baby Shower', icon: '👶', color: 'bg-blue-100 text-blue-600 border-blue-200' },
  { id: 'first-birthday', name: '1st Birthday', icon: '🎂', color: 'bg-yellow-100 text-yellow-600 border-yellow-200' },
  { id: 'cradle-ceremony', name: 'Cradle Ceremony', icon: '🛏️', color: 'bg-purple-100 text-purple-600 border-purple-200' },
  { id: 'housewarming', name: 'Housewarming', icon: '🏠', color: 'bg-green-100 text-green-600 border-green-200' },
  { id: 'other', name: 'Other', icon: '✨', color: 'bg-gray-100 text-gray-600 border-gray-200' },
];

export default function EventTypeSelection() {
  const navigate = useNavigate();
  const { setEventDetails, eventDetails } = useEvent();
  const [selectedType, setSelectedType] = useState<EventType | null>(eventDetails?.eventType || null);
  const [customEventType, setCustomEventType] = useState(eventDetails?.customEventType || '');
  const [showCustomInput, setShowCustomInput] = useState(selectedType === 'other');

  const handleSelect = (type: EventType) => {
    setSelectedType(type);
    if (type === 'other') {
      setShowCustomInput(true);
    } else {
      setShowCustomInput(false);
      setCustomEventType('');
    }
  };

  const handleContinue = () => {
    if (!selectedType) return;
    if (selectedType === 'other' && !customEventType.trim()) return;

    setEventDetails({
      ...eventDetails,
      eventType: selectedType,
      customEventType: selectedType === 'other' ? customEventType : undefined,
    } as any);

    navigate('/event-details');
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
      <ProgressBar current={1} total={5} />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          What are you celebrating?
        </h1>
        <p className="text-lg text-gray-600">
          Choose the type of event you'd like to create an invitation for
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {eventTypes.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card
              hover
              onClick={() => handleSelect(event.id)}
              className={`cursor-pointer transition-all ${
                selectedType === event.id
                  ? 'ring-2 ring-primary-500 border-primary-500'
                  : ''
              }`}
            >
              <div className="text-center">
                <div className={`w-20 h-20 ${event.color} rounded-full flex items-center justify-center text-4xl mx-auto mb-4 border-2 ${
                  selectedType === event.id ? 'scale-110' : ''
                } transition-transform`}>
                  {event.icon}
                </div>
                <h3 className="font-semibold text-gray-900">{event.name}</h3>
                {selectedType === event.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="mt-2"
                  >
                    <span className="text-primary-500 text-sm font-medium">✓ Selected</span>
                  </motion.div>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showCustomInput && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8"
          >
            <Input
              label="Event Type Name"
              placeholder="e.g., Engagement Party, Anniversary, etc."
              value={customEventType}
              onChange={(e) => setCustomEventType(e.target.value)}
              autoFocus
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={() => navigate('/')}>
          Back
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!selectedType || (selectedType === 'other' && !customEventType.trim())}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}

