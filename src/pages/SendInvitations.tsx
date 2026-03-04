import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, Link as LinkIcon, Share2, CheckCircle, Copy } from 'lucide-react';
import { useEvent } from '../context/EventContext';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';

export default function SendInvitations() {
  const navigate = useNavigate();
  const { eventDetails, guests, selectedTemplate } = useEvent();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [shareLink] = useState(`https://happymoments.in/invite/${Date.now()}`);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleSendSMS = async () => {
    setSending(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setSending(false);
    setSent(true);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const handleShareWhatsApp = () => {
    const message = `You're invited to ${eventDetails?.eventName}! View invitation: ${shareLink}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleContinue = () => {
    navigate('/payment');
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
      <ProgressBar current={5} total={5} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Send Your Invitations
        </h1>
        <p className="text-lg text-gray-600">
          Choose how you'd like to share your invitations with your guests
        </p>
      </motion.div>

      {/* Preview Card */}
      <Card className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Invitation Preview</h2>
        <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg p-6 text-center">
          <div className="text-6xl mb-4">{selectedTemplate?.preview || '🎉'}</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{eventDetails?.eventName}</h3>
          <p className="text-gray-600 mb-4">
            Organized by {eventDetails?.organizerName}
          </p>
          <div className="text-sm text-gray-600 space-y-1">
            <p>📅 {eventDetails?.date && new Date(eventDetails.date).toLocaleDateString()}</p>
            <p>🕐 {eventDetails?.time}</p>
            <p>📍 {eventDetails?.venue}</p>
          </div>
        </div>
      </Card>

      {/* Send Options */}
      <div className="space-y-4 mb-8">
        {/* SMS Option */}
        <Card hover>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center">
                <Send className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Send via SMS</h3>
                <p className="text-sm text-gray-600">
                  Send invitations to {guests.length} guest{guests.length !== 1 ? 's' : ''} via SMS
                </p>
              </div>
            </div>
            <Button
              onClick={handleSendSMS}
              disabled={sending || sent}
            >
              {sending ? 'Sending...' : sent ? 'Sent ✓' : 'Send SMS'}
            </Button>
          </div>
        </Card>

        {/* Shareable Link */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                <LinkIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Shareable Link</h3>
                <p className="text-sm text-gray-600">
                  Copy and share this link with your guests
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={shareLink}
              readOnly
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
            />
            <Button
              variant="outline"
              onClick={handleCopyLink}
            >
              {linkCopied ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2 inline" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2 inline" />
                  Copy
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Social Share */}
        <Card>
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
              <Share2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Share via Social Media</h3>
              <p className="text-sm text-gray-600">
                Share your invitation on WhatsApp and other platforms
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleShareWhatsApp} fullWidth>
              Share on WhatsApp
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: eventDetails?.eventName,
                    text: `You're invited to ${eventDetails?.eventName}!`,
                    url: shareLink,
                  });
                }
              }}
              fullWidth
            >
              Share via...
            </Button>
          </div>
        </Card>
      </div>

      {sent && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8 flex items-center space-x-3"
        >
          <CheckCircle className="w-6 h-6 text-green-600" />
          <div>
            <p className="font-semibold text-green-900">Invitations sent successfully!</p>
            <p className="text-sm text-green-700">
              Your guests will receive the invitations shortly.
            </p>
          </div>
        </motion.div>
      )}

      <div className="flex justify-between">
        <Button variant="ghost" onClick={() => navigate('/guests')}>
          Back
        </Button>
        <Button onClick={handleContinue}>
          Continue to Payment
        </Button>
      </div>
    </div>
  );
}

