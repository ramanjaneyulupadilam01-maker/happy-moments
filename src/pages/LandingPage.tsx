import { motion } from 'framer-motion';
import HeroStorytelling from '../components/HeroStorytelling';
import RotatingGallery from './RotatingGallery';
import FeaturesShowcase from '../components/FeaturesShowcase';

export default function LandingPage() {
  return (
    <div className="space-y-0">
      {/* Animated Background Elements - Continuous Floating */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" style={{ zIndex: 0 }}>
        <motion.div
          animate={{
            x: [0, 100, 200, 100, 0],
            y: [0, 50, 100, 50, 0],
            rotate: [0, 90, 180, 270, 360],
            scale: [1, 1.2, 1, 0.8, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-primary-300/20 to-pink-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, -200, -100, 0],
            y: [0, -50, -100, -50, 0],
            rotate: [360, 270, 180, 90, 0],
            scale: [1, 0.8, 1, 1.2, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-gradient-to-br from-pink-300/20 to-purple-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 150, 0, -150, 0],
            y: [0, -100, -200, -100, 0],
            rotate: [0, 180, 360, 180, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-br from-purple-300/15 to-blue-300/15 rounded-full blur-3xl"
        />
      </div>

      {/* Hero Section - Cultural Storytelling Animation */}
      <div className="relative" style={{ zIndex: 10 }}>
        <HeroStorytelling />
      </div>

      {/* Rotating Gallery Section */}
      <RotatingGallery />

      {/* Features Showcase Section */}
      <FeaturesShowcase />
    </div>
  );
}
