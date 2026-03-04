import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from './Button';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1600&q=80',
    title: 'Celebrate Joy',
    description: 'Create beautiful Gender Reveal invitations that capture the magic of the moment.',
    color: 'from-pink-500/20 to-blue-500/20'
  },
  {
    image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=1600&q=80',
    title: 'Shower with Love',
    description: 'Invite your loved ones to a Baby Shower they will remember forever.',
    color: 'from-blue-400/20 to-teal-400/20'
  },
  {
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1600&q=80',
    title: 'First Milestones',
    description: "Making your child's first birthday party look as special as they are.",
    color: 'from-yellow-400/20 to-orange-400/20'
  },
  {
    image: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=1600&q=80',
    title: 'Years of Togetherness',
    description: 'Design Anniversary invites that reflect the beauty of your journey together.',
    color: 'from-rose-500/20 to-purple-500/20'
  },
  {
    id: 'engagement',
    name: 'Engagement',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1600&q=80',
    title: 'Perfect Proposal',
    description: 'Announce your commitment with elegance and style.',
    color: 'from-indigo-500/20 to-pink-500/20'
  },
  {
    id: 'housewarming',
    name: 'Housewarming',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1600&q=80',
    title: 'New Beginnings',
    description: 'Welcome friends and family to your new home with warmth.',
    color: 'from-green-500/20 to-emerald-500/20'
  },
  {
    id: 'cradle-ceremony',
    name: 'Cradle Ceremony',
    image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=1600&q=80',
    title: 'Sacred Traditions',
    description: 'Celebrate your little one’s naming ceremony with grace.',
    color: 'from-purple-500/20 to-indigo-500/20'
  }
];

export default function HeroStorytelling() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-screen left-1/2 -translate-x-1/2 overflow-hidden bg-gray-950 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          {/* Image Layer */}
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "linear" }}
            className="absolute inset-0"
          >
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].title}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Color Tint Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].color} mix-blend-overlay opacity-60`} />
        </motion.div>
      </AnimatePresence>

      {/* Premium Overlays for Depth and Contrast */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-gray-950/80 via-transparent to-gray-950/80" />
      <div className="absolute inset-0 z-10 bg-black/30" />

      {/* Hero Content Layer */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center w-full pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md"
            >
              <span className="text-white text-xs md:text-sm font-bold tracking-[0.3em] uppercase">
                Happy Moments
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-[100px] font-black text-white leading-[0.95] tracking-tight drop-shadow-2xl">
              {slides[currentSlide].title.split(' ').map((word, i) => (
                <span key={i} className={i === 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-pink-400 block sm:inline' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1>

            <p className="text-lg md:text-2xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-lg">
              {slides[currentSlide].description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Fixed Buttons - Only animate on mount */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12"
        >
          <Link to="/event-type" className="w-full sm:w-auto">
            <Button size="lg" variant="primary" className="text-lg px-12 py-5 w-full sm:w-auto shadow-2xl hover:scale-105 transition-all duration-300">
              Create Your Invitation
            </Button>
          </Link>
          <Link to="/invitations" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="text-lg px-12 py-5 w-full sm:w-auto border-white/40 text-white hover:bg-white/10 backdrop-blur-md transition-all duration-300 hover:scale-105">
              Explore Events
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
