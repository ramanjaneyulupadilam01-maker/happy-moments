import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Users, CheckCircle, HelpCircle, XCircle, Mail, ChevronDown } from 'lucide-react';
import { useEvent } from '../context/EventContext';
import Card from '../components/Card';
import Button from '../components/Button';
import { RSVPStatus } from '../types';

const statusConfig: Record<RSVPStatus, { label: string; color: string; icon: any; bgColor: string }> = {
  'will-attend': {
    label: 'Will Attend',
    color: 'text-green-700',
    bgColor: 'bg-green-50',
    icon: CheckCircle,
  },
  tentative: {
    label: 'Tentative',
    color: 'text-yellow-700',
    bgColor: 'bg-yellow-50',
    icon: HelpCircle,
  },
  declined: {
    label: 'Declined',
    color: 'text-red-700',
    bgColor: 'bg-red-50',
    icon: XCircle,
  },
  'no-response': {
    label: 'No Response',
    color: 'text-gray-700',
    bgColor: 'bg-gray-50',
    icon: Mail,
  },
};

export default function RSVPDashboard() {
  const { eventDetails, guests } = useEvent();
  const [statusFilter, setStatusFilter] = useState<RSVPStatus | 'all'>('all');
  const [selectedEventId, setSelectedEventId] = useState('current');

  const mockPastEvents = [
    { id: 'past1', eventName: 'Engagement Party (Past)', date: '2023-11-20', time: '18:00', venue: 'The Ritz Carlton', status: 'past' },
    { id: 'past2', eventName: 'Rohan\'s 1st Birthday (Past)', date: '2023-05-15', time: '16:00', venue: 'Backyard Garden', status: 'past' }
  ];

  if (!eventDetails) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No event details found. Create an event to get started.</p>
      </div>
    );
  }

  const statusCounts = guests.reduce(
    (acc, guest) => {
      acc[guest.status] = (acc[guest.status] || 0) + 1;
      return acc;
    },
    {} as Record<RSVPStatus, number>
  );

  const filteredGuests =
    statusFilter === 'all'
      ? guests
      : guests.filter((guest) => guest.status === statusFilter);

  const totalGuests = guests.length;

  const activeEvent = selectedEventId === 'current'
    ? eventDetails
    : mockPastEvents.find(e => e.id === selectedEventId) || eventDetails;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            RSVP Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Track responses and manage your events
          </p>
        </motion.div>

        {/* Event Selector */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative min-w-[280px]"
        >
          <select
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="w-full appearance-none bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-10 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-medium"
          >
            <optgroup label="Upcoming Events">
              <option value="current">{eventDetails.eventName} (Current)</option>
            </optgroup>
            <optgroup label="Past Events">
              {mockPastEvents.map(evt => (
                <option key={evt.id} value={evt.id}>{evt.eventName}</option>
              ))}
            </optgroup>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
            <ChevronDown className="w-5 h-5" />
          </div>
        </motion.div>
      </div>

      {/* Event Summary */}
      <Card>
        <div className="flex items-center space-x-3 mb-4">
          <h2 className="text-xl font-semibold">{activeEvent.eventName}</h2>
          {activeEvent.status === 'past' && (
            <span className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full">
              Past Event
            </span>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-3">
            <Calendar className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-600">Date</p>
              <p className="font-medium">
                {activeEvent.date ? new Date(activeEvent.date).toLocaleDateString() : 'TBD'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Clock className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-600">Time</p>
              <p className="font-medium">{activeEvent.time || 'TBD'}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <MapPin className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-600">Venue</p>
              <p className="font-medium">{activeEvent.venue || 'TBD'}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* RSVP Status Breakdown */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(statusConfig).map(([status, config]) => {
          const count = statusCounts[status as RSVPStatus] || 0;
          const Icon = config.icon;
          return (
            <motion.div
              key={status}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-10 h-10 ${config.bgColor} rounded-full flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${config.color}`} />
                  </div>
                  <span className={`text-2xl font-bold ${config.color}`}>{count}</span>
                </div>
                <p className={`text-sm font-medium ${config.color}`}>{config.label}</p>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={statusFilter === 'all' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setStatusFilter('all')}
        >
          All ({totalGuests})
        </Button>
        {Object.entries(statusConfig).map(([status, config]) => {
          const count = statusCounts[status as RSVPStatus] || 0;
          return (
            <Button
              key={status}
              variant={statusFilter === status ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(status as RSVPStatus)}
            >
              {config.label} ({count})
            </Button>
          );
        })}
      </div>

      {/* Guest List */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">
            Guest List ({filteredGuests.length})
          </h2>
        </div>
        {filteredGuests.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No guests found for this filter.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredGuests.map((guest, index) => {
              const config = statusConfig[guest.status];
              const Icon = config.icon;
              return (
                <motion.div
                  key={guest.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <div className={`w-10 h-10 ${config.bgColor} rounded-full flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${config.color}`} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{guest.name}</p>
                      <p className="text-sm text-gray-600">{guest.phone}</p>
                      {guest.foodPreference && (
                        <p className="text-sm text-primary-600 mt-1 flex items-center">
                          🍽️ <span className="ml-1">{guest.foodPreference}</span>
                        </p>
                      )}
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${config.color} ${config.bgColor}`}>
                    {config.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}

