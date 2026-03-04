import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { useEvent } from '../context/EventContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import ProgressBar from '../components/ProgressBar';
import { EventDetails } from '../types';

const steps = [
  'Event Type',
  'Details',
  'Theme',
  'Preview',
  'Payment Gateway',
];

export default function EventDetailsForm() {
  const navigate = useNavigate();
  const { eventDetails, setEventDetails } = useEvent();
  const [formData, setFormData] = useState<Partial<EventDetails>>({
    eventName: eventDetails?.eventName || '',
    organizerName: eventDetails?.organizerName || '',
    firstName: eventDetails?.firstName || '',
    lastName: eventDetails?.lastName || '',
    expectedGuests: eventDetails?.expectedGuests || '',
    hosts: eventDetails?.hosts || [],
    venue: eventDetails?.venue || '',
    date: eventDetails?.date || '',
    time: eventDetails?.time || '',
    notes: eventDetails?.notes || '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.eventName?.trim()) newErrors.eventName = 'Event name is required';
    if (!formData.firstName?.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName?.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.organizerName?.trim()) newErrors.organizerName = 'Host is required';
    if (!formData.expectedGuests?.trim()) newErrors.expectedGuests = 'Guests list size is required';
    if (!formData.venue?.trim()) newErrors.venue = 'Venue is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (!validate()) return;

    setEventDetails({
      ...eventDetails,
      ...formData,
      hosts: formData.hosts || [],
    } as EventDetails);

    navigate('/templates');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 flex flex-col lg:flex-row gap-8">
      {/* Form Content */}
      <div className="flex-1 w-full min-w-0">
        <ProgressBar current={2} total={5} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tell us about your event
          </h1>
          <p className="text-lg text-gray-600">
            Fill in the details to personalize your invitation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          <Input
            label="Event Name *"
            placeholder="e.g., Baby Shower for Little One"
            value={formData.eventName || ''}
            onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
            error={errors.eventName}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="First Name *"
              placeholder="First name"
              value={formData.firstName || ''}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              error={errors.firstName}
            />
            <Input
              label="Last Name *"
              placeholder="Last name"
              value={formData.lastName || ''}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              error={errors.lastName}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Host *"
              placeholder="Primary host name"
              value={formData.organizerName || ''}
              onChange={(e) => setFormData({ ...formData, organizerName: e.target.value })}
              error={errors.organizerName}
            />
            <Input
              label="Venue *"
              placeholder="Event location"
              value={formData.venue || ''}
              onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
              error={errors.venue}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Guests List (Expected) *"
              placeholder="e.g., 50"
              type="number"
              value={formData.expectedGuests || ''}
              onChange={(e) => setFormData({ ...formData, expectedGuests: e.target.value })}
              error={errors.expectedGuests}
            />
            <Input
              label="Date *"
              type="date"
              value={formData.date || ''}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              error={errors.date}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <Input
            label="Time *"
            type="time"
            value={formData.time || ''}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            error={errors.time}
          />

          <Textarea
            label="Additional Notes (Optional)"
            placeholder="Any special instructions or information for your guests..."
            rows={4}
            value={formData.notes || ''}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          />
        </motion.div>

        <div className="flex justify-between mt-8">
          <Button variant="ghost" onClick={() => navigate('/event-type')}>
            Back
          </Button>
          <Button onClick={handleContinue}>
            Continue
          </Button>
        </div>
      </div>

      {/* Static Sidebar Roadmap */}
      <div className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-24 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Event Roadmap</h3>
          <div className="space-y-6">
            {steps.map((st, i) => {
              const stepNum = i + 1;
              const isDone = stepNum < 2;
              const isActive = stepNum === 2;
              return (
                <div key={i} className={`flex items-center space-x-4 ${isActive ? 'text-primary-600' : isDone ? 'text-green-600' : 'text-gray-400'}`}>
                  {isDone ? (
                    <CheckCircle className="w-6 h-6 flex-shrink-0" />
                  ) : isActive ? (
                    <div className="w-6 h-6 rounded-full flex items-center justify-center border-2 border-primary-600 flex-shrink-0 text-primary-600 bg-primary-50">
                      <span className="text-xs font-bold">{stepNum}</span>
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full flex items-center justify-center border-2 border-gray-300 flex-shrink-0 text-gray-400">
                      <span className="text-xs font-bold">{stepNum}</span>
                    </div>
                  )}
                  <span className={`text-[15px] ${isActive ? 'font-bold' : 'font-medium'}`}>{st}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
