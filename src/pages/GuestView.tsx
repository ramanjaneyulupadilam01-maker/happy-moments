import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, CheckCircle, HelpCircle, XCircle, Gift, Heart } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { RSVPStatus } from '../types';

// In production, this would fetch event data based on eventId
const mockEventData = {
  eventName: 'Baby Shower for Little One',
  organizerName: 'Priya Sharma',
  hosts: ['Priya & Raj Sharma'],
  venue: 'Grand Ballroom, Hotel Taj',
  date: '2024-03-15',
  time: '14:00',
  notes: 'Join us for an afternoon of celebration and joy!',
  templatePreview: '👶',
};

export default function GuestView() {
  const { eventId: _eventId } = useParams();
  const [rsvpStatus, setRsvpStatus] = useState<RSVPStatus | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showRegistry, setShowRegistry] = useState(false);
  const [foodPreference, setFoodPreference] = useState('');

  const handleRSVP = (status: RSVPStatus) => {
    setRsvpStatus(status);
    if (status === 'declined') {
      submitRSVP(status, '');
    }
  };

  const submitRSVP = (status: RSVPStatus, food: string) => {
    // In production, this would submit status and food to the backend
    console.log('Submitting RSVP:', status, food);
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <Heart className="w-12 h-12 text-primary-500 mx-auto mb-4" />
          <h1 className="text-2xl font-semibold text-gray-900">You're Invited!</h1>
        </motion.div>

        {/* Invitation Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="mb-8">
            <div className="text-center mb-6">
              <div className="text-8xl mb-4">{mockEventData.templatePreview}</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {mockEventData.eventName}
              </h2>
              <p className="text-gray-600">
                Organized by {mockEventData.organizerName}
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Calendar className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="font-medium">
                    {new Date(mockEventData.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Clock className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="text-sm text-gray-600">Time</p>
                  <p className="font-medium">{mockEventData.time}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <MapPin className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="text-sm text-gray-600">Venue</p>
                  <p className="font-medium">{mockEventData.venue}</p>
                </div>
              </div>
            </div>

            {mockEventData.notes && (
              <div className="p-4 bg-primary-50 rounded-lg">
                <p className="text-sm text-gray-700">{mockEventData.notes}</p>
              </div>
            )}
          </Card>
        </motion.div>

        {/* RSVP Section */}
        {!submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-center">
                Will you be attending?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Button
                  variant={rsvpStatus === 'will-attend' ? 'primary' : 'outline'}
                  onClick={() => handleRSVP('will-attend')}
                  fullWidth
                  className="h-20 flex-col"
                >
                  <CheckCircle className="w-6 h-6 mb-2" />
                  Will Attend
                </Button>
                <Button
                  variant={rsvpStatus === 'tentative' ? 'primary' : 'outline'}
                  onClick={() => handleRSVP('tentative')}
                  fullWidth
                  className="h-20 flex-col"
                >
                  <HelpCircle className="w-6 h-6 mb-2" />
                  Tentative
                </Button>
                <Button
                  variant={rsvpStatus === 'declined' ? 'primary' : 'outline'}
                  onClick={() => handleRSVP('declined')}
                  fullWidth
                  className="h-20 flex-col"
                >
                  <XCircle className="w-6 h-6 mb-2" />
                  Can't Attend
                </Button>
              </div>

              {(rsvpStatus === 'will-attend' || rsvpStatus === 'tentative') && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6 pt-6 border-t border-gray-200"
                >
                  <h4 className="font-semibold mb-3">Dietary Requirements & Remarks</h4>
                  <Input
                    placeholder="Any food allergies or preferences? (Optional)"
                    value={foodPreference}
                    onChange={(e) => setFoodPreference(e.target.value)}
                  />
                  <div className="mt-4">
                    <Button
                      fullWidth
                      onClick={() => submitRSVP(rsvpStatus, foodPreference)}
                    >
                      Confirm RSVP
                    </Button>
                  </div>
                </motion.div>
              )}
            </Card>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8"
          >
            <Card className="bg-green-50 border-green-200 text-center">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-green-900 mb-2">
                Thank you for your response!
              </h3>
              <p className="text-green-700">
                Your RSVP has been recorded. We look forward to celebrating with you!
              </p>
            </Card>
          </motion.div>
        )}

        {/* Registry/Gift Card Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <div className="text-center">
              <Gift className="w-12 h-12 text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Baby Registry</h3>
              <p className="text-gray-600 mb-4">
                View the registry to see what the parents need for their little one
              </p>
              <Button onClick={() => setShowRegistry(!showRegistry)}>
                {showRegistry ? 'Hide Registry' : 'View Registry'}
              </Button>
            </div>

            {showRegistry && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-6 pt-6 border-t border-gray-200"
              >
                <p className="text-sm text-gray-600 mb-4">
                  Registry items would be displayed here. In production, this would show
                  the actual registry items from the event.
                </p>
                <Button variant="outline" fullWidth>
                  Contribute via Gift Card
                </Button>
              </motion.div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

