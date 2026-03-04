import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Heart, Sparkles, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import { EventType } from '../types';

interface InvitationCard {
  id: string;
  name: string;
  preview: string;
  eventType: EventType;
  style: string;
  color: string;
  gradient: string;
  description: string;
  popular?: boolean;
}

const allInvitations: InvitationCard[] = [
  // Marriage Invitations
  {
    id: 'm1',
    name: 'Royal Wedding Elegance',
    preview: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=80',
    eventType: 'marriage',
    style: 'Elegant',
    color: 'from-red-100 to-red-200',
    gradient: 'bg-gradient-to-br from-red-400 via-red-500 to-red-600',
    description: 'Sophisticated red and gold design for weddings',
    popular: true,
  },
  {
    id: 'm2',
    name: 'Classic White Wedding',
    preview: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
    eventType: 'marriage',
    style: 'Classic',
    color: 'from-white to-gray-100',
    gradient: 'bg-gradient-to-br from-white via-gray-100 to-gray-200',
    description: 'Timeless white and silver wedding theme',
    popular: true,
  },
  {
    id: 'm3',
    name: 'Floral Wedding Bliss',
    preview: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    eventType: 'marriage',
    style: 'Floral',
    color: 'from-pink-100 to-rose-200',
    gradient: 'bg-gradient-to-br from-pink-400 via-rose-500 to-red-500',
    description: 'Beautiful floral patterns for romantic weddings',
  },
  {
    id: 'm4',
    name: 'Modern Minimalist Wedding',
    preview: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    eventType: 'marriage',
    style: 'Minimal',
    color: 'from-gray-100 to-gray-200',
    gradient: 'bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500',
    description: 'Clean and contemporary wedding design',
  },
  // Engagement Invitations
  {
    id: 'e1',
    name: 'Romantic Engagement',
    preview: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80',
    eventType: 'engagement',
    style: 'Elegant',
    color: 'from-pink-100 to-pink-200',
    gradient: 'bg-gradient-to-br from-pink-400 via-rose-500 to-pink-600',
    description: 'Romantic pink theme for engagement celebrations',
    popular: true,
  },
  {
    id: 'e2',
    name: 'Golden Engagement',
    preview: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800&q=80',
    eventType: 'engagement',
    style: 'Classic',
    color: 'from-yellow-100 to-amber-200',
    gradient: 'bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-500',
    description: 'Elegant gold and amber engagement design',
  },
  {
    id: 'e3',
    name: 'Dreamy Engagement',
    preview: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
    eventType: 'engagement',
    style: 'Pastel',
    color: 'from-purple-100 to-pink-200',
    gradient: 'bg-gradient-to-br from-purple-400 via-pink-500 to-rose-500',
    description: 'Soft pastel colors for dreamy engagements',
  },
  // Birthday Invitations
  {
    id: 'b1',
    name: 'Vibrant Birthday Party',
    preview: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80',
    eventType: 'birthday',
    style: 'Vibrant',
    color: 'from-yellow-100 to-orange-200',
    gradient: 'bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500',
    description: 'Colorful and joyful birthday celebration',
    popular: true,
  },
  {
    id: 'b2',
    name: 'Elegant Birthday',
    preview: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
    eventType: 'birthday',
    style: 'Elegant',
    color: 'from-blue-100 to-purple-200',
    gradient: 'bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500',
    description: 'Sophisticated birthday design',
  },
  {
    id: 'b3',
    name: 'Fun Birthday Bash',
    preview: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
    eventType: 'birthday',
    style: 'Vibrant',
    color: 'from-indigo-100 to-pink-200',
    gradient: 'bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500',
    description: 'Fun and energetic birthday theme',
  },
  // Anniversary
  {
    id: 'a1',
    name: 'Golden Anniversary',
    preview: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&q=80',
    eventType: 'anniversary',
    style: 'Classic',
    color: 'from-amber-100 to-yellow-200',
    gradient: 'bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500',
    description: 'Elegant golden theme for anniversaries',
    popular: true,
  },
  {
    id: 'a2',
    name: 'Romantic Anniversary',
    preview: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    eventType: 'anniversary',
    style: 'Elegant',
    color: 'from-red-100 to-pink-200',
    gradient: 'bg-gradient-to-br from-red-400 via-rose-500 to-pink-500',
    description: 'Romantic design for special anniversaries',
  },
  // Baby Shower
  {
    id: 'bs1',
    name: 'Modern Blue Bliss',
    preview: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&q=80',
    eventType: 'baby-shower',
    style: 'Modern',
    color: 'from-blue-100 to-blue-200',
    gradient: 'bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600',
    description: 'Contemporary blue theme for baby showers',
    popular: true,
  },
  {
    id: 'bs2',
    name: 'Floral Garden Party',
    preview: 'https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?w=800&q=80',
    eventType: 'baby-shower',
    style: 'Floral',
    color: 'from-purple-100 to-purple-200',
    gradient: 'bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600',
    description: 'Beautiful floral patterns for elegant celebrations',
    popular: true,
  },
  // Gender Reveal
  {
    id: 'gr1',
    name: 'Elegant Pink Dream',
    preview: 'https://images.unsplash.com/photo-1515255474916-d98c56fa7ea2?w=800&q=80',
    eventType: 'gender-reveal',
    style: 'Elegant',
    color: 'from-pink-100 to-pink-200',
    gradient: 'bg-gradient-to-br from-pink-400 via-pink-500 to-pink-600',
    description: 'Sophisticated pink design perfect for gender reveals',
    popular: true,
  },
  {
    id: 'gr2',
    name: 'Soft Pastel Dreams',
    preview: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
    eventType: 'gender-reveal',
    style: 'Pastel',
    color: 'from-rose-100 to-rose-200',
    gradient: 'bg-gradient-to-br from-rose-400 via-rose-500 to-rose-600',
    description: 'Gentle pastel colors for sweet moments',
  },
  // First Birthday
  {
    id: 'fb1',
    name: 'Classic Golden Hour',
    preview: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    eventType: 'first-birthday',
    style: 'Classic',
    color: 'from-yellow-100 to-yellow-200',
    gradient: 'bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600',
    description: 'Timeless golden design for first birthdays',
  },
  {
    id: 'fb2',
    name: 'Vibrant Celebration',
    preview: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=800&q=80',
    eventType: 'first-birthday',
    style: 'Vibrant',
    color: 'from-indigo-100 to-indigo-200',
    gradient: 'bg-gradient-to-br from-indigo-400 via-indigo-500 to-indigo-600',
    description: 'Colorful and joyful design for happy occasions',
  },
  // Housewarming
  {
    id: 'hw1',
    name: 'Minimalist Elegance',
    preview: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
    eventType: 'housewarming',
    style: 'Minimal',
    color: 'from-gray-100 to-gray-200',
    gradient: 'bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600',
    description: 'Clean and simple design for modern events',
  },
  {
    id: 'hw2',
    name: 'Nature Inspired',
    preview: 'https://images.unsplash.com/photo-1501183638710-841dd1904471?w=800&q=80',
    eventType: 'housewarming',
    style: 'Nature',
    color: 'from-green-100 to-green-200',
    gradient: 'bg-gradient-to-br from-green-400 via-green-500 to-green-600',
    description: 'Natural and earthy tones for home celebrations',
  },
  // Cradle Ceremony
  {
    id: 'cc1',
    name: 'Royal Purple Majesty',
    preview: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&q=80',
    eventType: 'cradle-ceremony',
    style: 'Royal',
    color: 'from-violet-100 to-violet-200',
    gradient: 'bg-gradient-to-br from-violet-400 via-violet-500 to-violet-600',
    description: 'Regal purple design for special ceremonies',
  },
];

const eventTypeFilters: { id: EventType | 'all'; name: string }[] = [
  { id: 'all', name: 'All Events' },
  { id: 'marriage', name: 'Marriage' },
  { id: 'engagement', name: 'Engagement' },
  { id: 'birthday', name: 'Birthday' },
  { id: 'anniversary', name: 'Anniversary' },
  { id: 'baby-shower', name: 'Baby Shower' },
  { id: 'gender-reveal', name: 'Gender Reveal' },
  { id: 'first-birthday', name: '1st Birthday' },
  { id: 'cradle-ceremony', name: 'Cradle Ceremony' },
  { id: 'housewarming', name: 'Housewarming' },
];

const styleFilters = ['All Styles', 'Elegant', 'Modern', 'Classic', 'Floral', 'Minimal', 'Vibrant', 'Pastel', 'Nature', 'Royal', 'Bright'];

export default function AllInvitations() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get('category') as EventType | null;
  
  const [searchQuery, setSearchQuery] = useState('');
  const [eventFilter, setEventFilter] = useState<EventType | 'all'>(categoryFromUrl || 'all');
  const [styleFilter, setStyleFilter] = useState('All Styles');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  useEffect(() => {
    if (categoryFromUrl) {
      setEventFilter(categoryFromUrl);
    }
  }, [categoryFromUrl]);

  const filteredInvitations = allInvitations.filter((invitation) => {
    const matchesSearch = invitation.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invitation.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesEvent = eventFilter === 'all' || invitation.eventType === eventFilter;
    const matchesStyle = styleFilter === 'All Styles' || invitation.style === styleFilter;
    return matchesSearch && matchesEvent && matchesStyle;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50 relative overflow-hidden">
      {/* Animated Background Elements - Continuous Multi-Layer Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 200, 100, 0],
            y: [0, 50, 100, 50, 0],
            rotate: [0, 90, 180, 270, 360],
            scale: [1, 1.3, 1, 0.7, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-primary-300/25 to-pink-300/25 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, -200, -100, 0],
            y: [0, -50, -100, -50, 0],
            rotate: [360, 270, 180, 90, 0],
            scale: [1, 0.7, 1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-pink-300/25 to-purple-300/25 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 150, 0, -150, 0],
            y: [0, -100, -200, -100, 0],
            rotate: [0, 180, 360, 180, 0],
            scale: [1, 1.2, 1, 0.8, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-br from-purple-300/20 to-blue-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -80, 0, 80, 0],
            y: [0, 120, 240, 120, 0],
            rotate: [0, -90, -180, -270, -360],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-br from-blue-300/15 to-cyan-300/15 rounded-full blur-3xl"
        />
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ef4444' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 via-transparent to-pink-500/10"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 text-center"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 10 }}
            className="inline-block mb-6"
          >
            <Heart className="w-16 h-16 text-primary-500 mx-auto drop-shadow-lg" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          >
            Explore Our{' '}
            <span className="bg-gradient-to-r from-primary-500 via-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse">
              Invitation Collection
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-600 w-full mb-8"
          >
            Discover beautiful, professionally designed invitations for every special moment in your life
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/event-type">
              <Button size="lg" className="text-base px-8 shadow-lg hover:shadow-xl transition-all">
                Create Your Invitation
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-base px-8">
              <Sparkles className="w-4 h-4 mr-2 inline" />
              View Features
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Filters Section - Floating & Glow Animation */}
      <section className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, type: 'spring', stiffness: 100 }}
          className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 md:p-8 border border-gray-200 relative overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-transparent to-pink-500/5"
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
          {/* Search Bar */}
          <div className="relative mb-6 z-10">
            <motion.div
              animate={{
                scale: [1, 1.02, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search invitations by name or style..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            </motion.div>
          </div>

          {/* Filter Buttons */}
          <div className="space-y-4 z-10 relative">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <motion.span
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  className="inline-block"
                >
                  <Filter className="w-4 h-4 inline mr-1" />
                </motion.span>
                Event Type
              </label>
              <div className="flex flex-wrap gap-2">
                {eventTypeFilters.map((filter, index) => (
                  <motion.button
                    key={filter.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: eventFilter === filter.id ? [0, -3, 0] : 0,
                      boxShadow: eventFilter === filter.id
                        ? [
                            '0 4px 6px rgba(239, 68, 68, 0.3)',
                            '0 8px 15px rgba(239, 68, 68, 0.5)',
                            '0 4px 6px rgba(239, 68, 68, 0.3)',
                          ]
                        : 'none',
                    }}
                    transition={{
                      opacity: { delay: index * 0.05, duration: 0.3 },
                      scale: { delay: index * 0.05, duration: 0.3 },
                      y: {
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                      boxShadow: {
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }}
                    onClick={() => {
                      setEventFilter(filter.id);
                      setSearchParams(filter.id === 'all' ? {} : { category: filter.id });
                    }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      eventFilter === filter.id
                        ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {filter.name}
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Style</label>
              <div className="flex flex-wrap gap-2">
                {styleFilters.map((style, index) => (
                  <motion.button
                    key={style}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: styleFilter === style ? [0, -3, 0] : 0,
                      boxShadow: styleFilter === style
                        ? [
                            '0 4px 6px rgba(239, 68, 68, 0.3)',
                            '0 8px 15px rgba(239, 68, 68, 0.5)',
                            '0 4px 6px rgba(239, 68, 68, 0.3)',
                          ]
                        : 'none',
                    }}
                    transition={{
                      opacity: { delay: index * 0.05, duration: 0.3 },
                      scale: { delay: index * 0.05, duration: 0.3 },
                      y: {
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                      boxShadow: {
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }}
                    onClick={() => setStyleFilter(style)}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      styleFilter === style
                        ? 'bg-gradient-to-r from-primary-500 to-pink-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {style}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Invitations Grid */}
      <section className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 mb-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {filteredInvitations.length} Beautiful Invitation{filteredInvitations.length !== 1 ? 's' : ''} Found
          </h2>
          <p className="text-gray-600">Click on any card to use it for your event</p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${eventFilter}-${styleFilter}-${searchQuery}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredInvitations.map((invitation, index) => (
              <motion.div
                key={invitation.id}
                initial={{ opacity: 0, y: 50, scale: 0.5, rotateY: -90 }}
                animate={{
                  opacity: 1,
                  y: [0, -8, 0],
                  scale: 1,
                  rotateY: 0,
                  rotate: [0, 2, -2, 0],
                }}
                transition={{
                  opacity: { 
                    duration: 0.8, 
                    delay: index * 0.08,
                  },
                  scale: { 
                    duration: 0.8, 
                    delay: index * 0.08,
                    type: 'spring',
                    stiffness: 100,
                    damping: 10
                  },
                  rotateY: { 
                    duration: 0.8, 
                    delay: index * 0.08,
                  },
                  y: {
                    duration: 3 + index * 0.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  rotate: {
                    duration: 4 + index * 0.3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
                whileHover={{ 
                  y: -15, 
                  scale: 1.05,
                  rotateY: 10,
                  z: 50,
                }}
                onHoverStart={() => setHoveredCard(invitation.id)}
                onHoverEnd={() => setHoveredCard(null)}
                style={{ perspective: 1000 }}
                className="relative"
              >
                <Card
                  hover
                  className="overflow-hidden cursor-pointer h-full flex flex-col group shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  {/* Popular Badge */}
                  {invitation.popular && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="absolute top-3 right-3 z-10 bg-gradient-to-r from-primary-500 to-pink-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg"
                    >
                      ⭐ Popular
                    </motion.div>
                  )}

                  {/* Invitation Preview */}
                  <div className={`relative h-48 \${invitation.gradient} flex items-center justify-center overflow-hidden`}>
                    <motion.div
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        scale: {
                          duration: 5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        },
                      }}
                      className="absolute inset-0 w-full h-full"
                    >
                      <img src={invitation.preview} alt={invitation.name} className="w-full h-full object-cover" />
                    </motion.div>
                    <motion.div
                      animate={{
                        x: ['-100%', '100%'],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                    <motion.div
                      animate={{
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
                    />
                    {hoveredCard === invitation.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1.2 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute inset-0 bg-white/20 backdrop-blur-sm"
                      />
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col bg-white">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-lg text-gray-900 group-hover:text-primary-600 transition-colors">
                        {invitation.name}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-3 flex-1">{invitation.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full font-medium">
                        {invitation.style}
                      </span>
                      <motion.div
                        animate={{ x: hoveredCard === invitation.id ? 8 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight className="w-5 h-5 text-primary-500" />
                      </motion.div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredInvitations.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No invitations found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your filters or search query</p>
            <Button onClick={() => {
              setSearchQuery('');
              setEventFilter('all');
              setStyleFilter('All Styles');
              setSearchParams({});
            }}>
              Clear Filters
            </Button>
          </motion.div>
        )}
      </section>

      {/* CTA Section - Gradient Wave & Pulse Animation */}
      <section className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 mb-16">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5 rounded-2xl"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ef4444' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-gradient-to-r from-primary-500 via-pink-500 to-purple-500 rounded-2xl p-8 md:p-12 text-center text-white shadow-2xl overflow-hidden"
        >
          <motion.div
            className="absolute inset-0"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              backgroundImage: `linear-gradient(90deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.1) 100%)`,
              backgroundSize: '200% 100%',
            }}
          />
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="inline-block mb-4 relative z-10"
          >
            <motion.div
              animate={{
                filter: [
                  'drop-shadow(0 0 10px rgba(255,255,255,0.5))',
                  'drop-shadow(0 0 30px rgba(255,255,255,0.8))',
                  'drop-shadow(0 0 10px rgba(255,255,255,0.5))',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Heart className="w-12 h-12 mx-auto drop-shadow-lg" />
            </motion.div>
          </motion.div>
          <motion.h2
            animate={{
              textShadow: [
                '0 0 0px rgba(255,255,255,0)',
                '0 0 20px rgba(255,255,255,0.5)',
                '0 0 0px rgba(255,255,255,0)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="text-3xl md:text-4xl font-bold mb-4 relative z-10"
          >
            Ready to Create Your Perfect Invitation?
          </motion.h2>
          <p className="text-lg text-white/90 mb-8 w-full relative z-10">
            Choose from our collection or customize your own design. Start creating beautiful invitations in minutes!
          </p>
          <Link to="/event-type">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  '0 4px 15px rgba(0,0,0,0.2)',
                  '0 8px 30px rgba(255,255,255,0.4)',
                  '0 4px 15px rgba(0,0,0,0.2)',
                ],
              }}
              transition={{
                boxShadow: {
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
              className="relative z-10"
            >
              <Button size="lg" variant="secondary" className="text-base px-8">
                Get Started Now
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
