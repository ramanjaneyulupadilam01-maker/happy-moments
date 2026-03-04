import { ReactNode, useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, ChevronDown, Menu, X, Sparkles, Grid3x3, ShoppingCart, User } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

interface LayoutProps {
  children: ReactNode;
  showHeader?: boolean;
}

const invitationCategories = [
  { id: 'marriage', name: 'Marriage', icon: '💍', color: 'text-red-600', gradient: 'from-red-500 to-pink-500' },
  { id: 'engagement', name: 'Engagement', icon: '💑', color: 'text-pink-600', gradient: 'from-pink-500 to-rose-500' },
  { id: 'birthday', name: 'Birthday', icon: '🎂', color: 'text-yellow-600', gradient: 'from-yellow-500 to-orange-500' },
  { id: 'baby-shower', name: 'Baby Shower', icon: '👶', color: 'text-blue-600', gradient: 'from-blue-500 to-cyan-500' },
  { id: 'gender-reveal', name: 'Gender Reveal', icon: '🎉', color: 'text-purple-600', gradient: 'from-purple-500 to-pink-500' },
  { id: 'anniversary', name: 'Anniversary', icon: '💐', color: 'text-rose-600', gradient: 'from-rose-500 to-pink-500' },
  { id: 'housewarming', name: 'Housewarming', icon: '🏠', color: 'text-green-600', gradient: 'from-green-500 to-emerald-500' },
  { id: 'first-birthday', name: '1st Birthday', icon: '🎈', color: 'text-orange-600', gradient: 'from-orange-500 to-yellow-500' },
  { id: 'cradle-ceremony', name: 'Cradle Ceremony', icon: '🛏️', color: 'text-indigo-600', gradient: 'from-indigo-500 to-purple-500' },
];

export default function Layout({ children, showHeader = true }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const headerBlur = useTransform(scrollY, [0, 100], [8, 12]);
  const isGuestView = location.pathname.startsWith('/invite/');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCategoryClick = (categoryId: string) => {
    navigate(`/invitations?category=${categoryId}`);
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  if (isGuestView) {
    return <div className="min-h-screen bg-gray-50">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {showHeader && (
        <motion.header
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backdropFilter: `blur(${headerBlur}px)`,
          }}
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
            ? 'bg-white shadow-xl border-b border-gray-200/50'
            : 'bg-white shadow-md border-b border-gray-200/30'
            }`}
        >
          {/* Animated Background Gradient */}
          <motion.div
            className="absolute inset-0 opacity-5 pointer-events-none"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              backgroundImage: 'linear-gradient(135deg, #ef4444 0%, #ec4899 50%, #a855f7 100%)',
              backgroundSize: '200% 200%',
            }}
          />

          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
            <div className="flex justify-between items-center h-16 sm:h-20">
              {/* Logo Section */}
              <Link to="/" className="flex items-center space-x-3 group relative">
                <motion.div
                  className="relative"
                  whileHover={{
                    scale: 1.15,
                    rotate: [0, -10, 10, -10, 0],
                    transition: { type: 'spring', stiffness: 400, damping: 10 }
                  }}
                  animate={{
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    rotate: {
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    },
                    scale: {
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    },
                  }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary-500 to-pink-500 rounded-full blur-xl opacity-50"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  <Heart className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-primary-500 relative z-10 drop-shadow-lg" />
                </motion.div>
                <motion.span
                  className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-primary-500 via-pink-500 to-purple-500 bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{
                    backgroundSize: '200% 200%',
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  Happy Moments
                </motion.span>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-4 xl:space-x-6">
                {/* View All Invitations Link */}
                <Link to="/invitations">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 px-3 xl:px-4 py-2 xl:py-2.5 text-sm xl:text-base text-gray-700 hover:text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-300"
                  >
                    <Grid3x3 className="w-4 h-4" />
                    <span>All Invitations</span>
                  </motion.button>
                </Link>

                {/* Invitations Dropdown */}
                <div className="relative">
                  <motion.button
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 px-3 xl:px-4 py-2 xl:py-2.5 text-sm xl:text-base text-gray-700 hover:text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-300"
                  >
                    <span>Invitations</span>
                    <motion.div
                      animate={{ rotate: dropdownOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </motion.button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        onMouseEnter={() => setDropdownOpen(true)}
                        onMouseLeave={() => setDropdownOpen(false)}
                        className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-200/50 p-2 z-50"
                      >
                        <div className="grid grid-cols-1 gap-1">
                          {invitationCategories.map((category, index) => (
                            <motion.button
                              key={category.id}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.03 }}
                              onClick={() => handleCategoryClick(category.id)}
                              onMouseEnter={() => setHoveredCategory(category.id)}
                              onMouseLeave={() => setHoveredCategory(null)}
                              whileHover={{ scale: 1.02, x: 4 }}
                              whileTap={{ scale: 0.98 }}
                              className={`relative flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 overflow-hidden ${hoveredCategory === category.id
                                ? 'text-white shadow-lg'
                                : 'text-gray-700 hover:text-gray-900'
                                }`}
                            >
                              {/* Animated Background Gradient */}
                              <AnimatePresence>
                                {hoveredCategory === category.id && (
                                  <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{ duration: 0.3 }}
                                    className={`absolute inset-0 bg-gradient-to-r ${category.gradient} rounded-xl`}
                                  />
                                )}
                              </AnimatePresence>

                              {/* Shimmer Effect */}
                              {hoveredCategory === category.id && (
                                <motion.div
                                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                  animate={{
                                    x: ['-100%', '100%'],
                                  }}
                                  transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: 'linear',
                                  }}
                                />
                              )}

                              <motion.span
                                className="text-xl relative z-10"
                                animate={{
                                  rotate: hoveredCategory === category.id ? [0, 10, -10, 0] : 0,
                                  scale: hoveredCategory === category.id ? [1, 1.2, 1] : 1,
                                }}
                                transition={{ duration: 0.5 }}
                              >
                                {category.icon}
                              </motion.span>
                              <span className="relative z-10">{category.name}</span>
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Shopping Link */}
                <Link to="/shopping">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 px-3 xl:px-4 py-2 xl:py-2.5 text-sm xl:text-base text-gray-700 hover:text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-300"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Shopping</span>
                  </motion.button>
                </Link>

                {/* Create Event Button */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <Link to="/event-type">
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative px-4 xl:px-6 py-2 xl:py-2.5 text-sm xl:text-base bg-gradient-to-r from-primary-500 via-pink-500 to-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                    >
                      {/* Animated Gradient Background */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-primary-600 via-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        animate={{
                          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        style={{
                          backgroundSize: '200% 200%',
                        }}
                      />

                      {/* Shimmer Effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        animate={{
                          x: ['-100%', '100%'],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'linear',
                          repeatDelay: 1,
                        }}
                      />

                      <span className="relative z-10 flex items-center">
                        <Sparkles className="w-3.5 h-3.5 xl:w-4 xl:h-4 mr-1.5 xl:mr-2" />
                        Create Event
                      </span>
                    </motion.button>
                  </Link>
                </motion.div>

                {/* Sign In Link */}
                <Link to="/signin">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 px-4 xl:px-5 py-2 xl:py-2.5 text-sm xl:text-base text-primary-600 hover:text-white font-semibold rounded-full border-2 border-primary-500 hover:bg-primary-600 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <User className="w-4 h-4" />
                    <span>Sign In</span>
                  </motion.button>
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="lg:hidden p-2.5 rounded-xl text-gray-700 hover:bg-gray-100 hover:text-primary-600 transition-colors relative"
              >
                <AnimatePresence mode="wait">
                  {mobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-6 h-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:hidden py-4 sm:py-6 border-t border-gray-200/50 overflow-hidden"
                >
                  {/* Mobile View All Invitations */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-3 sm:mb-4"
                  >
                    <Link to="/invitations">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 sm:py-3 text-sm sm:text-base text-gray-700 hover:text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-300"
                      >
                        <Grid3x3 className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span>View All Invitations</span>
                      </motion.button>
                    </Link>
                  </motion.div>

                  {/* Mobile Shopping */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="mb-3 sm:mb-4"
                  >
                    <Link to="/shopping">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 sm:py-3 text-sm sm:text-base text-gray-700 hover:text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-300"
                      >
                        <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span>Shopping</span>
                      </motion.button>
                    </Link>
                  </motion.div>

                  {/* Mobile Categories Grid */}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
                    {invitationCategories.map((category, index) => (
                      <motion.button
                        key={category.id}
                        initial={{ opacity: 0, x: -20, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{
                          delay: index * 0.05,
                          type: 'spring',
                          stiffness: 200,
                          damping: 20
                        }}
                        whileHover={{ scale: 1.02, x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleCategoryClick(category.id)}
                        className={`relative flex items-center space-x-1.5 sm:space-x-2 px-2.5 sm:px-4 py-2 sm:py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 overflow-hidden ${hoveredCategory === category.id
                          ? 'text-white shadow-lg'
                          : 'text-gray-700 hover:text-gray-900 bg-white/50 hover:bg-white/80'
                          }`}
                        onHoverStart={() => setHoveredCategory(category.id)}
                        onHoverEnd={() => setHoveredCategory(null)}
                      >
                        <AnimatePresence>
                          {hoveredCategory === category.id && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className={`absolute inset-0 bg-gradient-to-r ${category.gradient} rounded-xl`}
                            />
                          )}
                        </AnimatePresence>
                        <motion.span
                          className="text-xl relative z-10"
                          animate={{
                            rotate: hoveredCategory === category.id ? [0, 10, -10, 0] : 0,
                            scale: hoveredCategory === category.id ? [1, 1.2, 1] : 1,
                          }}
                        >
                          {category.icon}
                        </motion.span>
                        <span className="relative z-10">{category.name}</span>
                      </motion.button>
                    ))}
                  </div>

                  {/* Mobile Create Event Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-2 sm:mt-0"
                  >
                    <Link to="/event-type">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-gradient-to-r from-primary-500 via-pink-500 to-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span>Create Event</span>
                      </motion.button>
                    </Link>
                  </motion.div>

                  {/* Mobile Sign In */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="mt-3 sm:mt-4"
                  >
                    <Link to="/signin" onClick={() => setMobileMenuOpen(false)}>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 sm:py-3 text-sm sm:text-base text-primary-600 hover:text-white font-bold rounded-xl border-2 border-primary-500 hover:bg-primary-600 transition-all duration-300"
                      >
                        <User className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                        <span>Sign In</span>
                      </motion.button>
                    </Link>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
        </motion.header>
      )}
      <main className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 lg:py-10 ${showHeader ? (location.pathname === '/' ? 'pt-0' : 'pt-20 sm:pt-24 lg:pt-28') : ''}`}>
        {children}
      </main>
      {showHeader && (
        <footer className="relative mt-8 sm:mt-12 lg:mt-16 overflow-hidden">
          {/* Animated Wave Top Border */}
          <div className="relative h-16 sm:h-20 lg:h-24 -mt-8 sm:-mt-12 lg:-mt-16 overflow-hidden">
            <motion.svg
              className="absolute bottom-0 left-0 w-full h-full"
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <defs>
                <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#ec4899" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.8" />
                </linearGradient>
              </defs>
              <motion.path
                d="M0,60 Q360,20 720,60 T1440,60 L1440,120 L0,120 Z"
                fill="url(#waveGradient1)"
                animate={{
                  d: [
                    "M0,60 Q360,20 720,60 T1440,60 L1440,120 L0,120 Z",
                    "M0,60 Q360,40 720,60 T1440,60 L1440,120 L0,120 Z",
                    "M0,60 Q360,20 720,60 T1440,60 L1440,120 L0,120 Z",
                  ],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </motion.svg>
            <motion.svg
              className="absolute bottom-0 left-0 w-full h-full opacity-60"
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ec4899" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#a855f7" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              <motion.path
                d="M0,80 Q360,40 720,80 T1440,80 L1440,120 L0,120 Z"
                fill="url(#waveGradient2)"
                animate={{
                  d: [
                    "M0,80 Q360,40 720,80 T1440,80 L1440,120 L0,120 Z",
                    "M0,80 Q360,60 720,80 T1440,80 L1440,120 L0,120 Z",
                    "M0,80 Q360,40 720,80 T1440,80 L1440,120 L0,120 Z",
                  ],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </motion.svg>
          </div>

          {/* Main Footer Content */}
          <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
            {/* Animated Gradient Overlay */}
            <motion.div
              className="absolute inset-0 opacity-20"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                backgroundImage: 'linear-gradient(135deg, #ef4444 0%, #ec4899 30%, #a855f7 60%, #ef4444 100%)',
                backgroundSize: '200% 200%',
              }}
            />

            {/* Invitation-themed Background Pattern */}
            <motion.div
              className="absolute inset-0 opacity-10"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
                opacity: [0.08, 0.12, 0.08],
              }}
              transition={{
                backgroundPosition: {
                  duration: 30,
                  repeat: Infinity,
                  ease: 'linear',
                },
                opacity: {
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ef4444' fill-opacity='0.3'%3E%3Cpath d='M100 100c0-27.614-22.386-50-50-50s-50 22.386-50 50 22.386 50 50 50 50-22.386 50-50zm-50-75c-41.421 0-75 33.579-75 75s33.579 75 75 75 75-33.579 75-75-33.579-75-75-75z'/%3E%3Cpath d='M150 50c0-13.807-11.193-25-25-25s-25 11.193-25 25 11.193 25 25 25 25-11.193 25-25zm-25-37.5c-6.91 0-12.5 5.59-12.5 12.5s5.59 12.5 12.5 12.5 12.5-5.59 12.5-12.5-5.59-12.5-12.5-12.5z'/%3E%3Cpath d='M175 125c0-13.807-11.193-25-25-25s-25 11.193-25 25 11.193 25 25 25 25-11.193 25-25zm-25-37.5c-6.91 0-12.5 5.59-12.5 12.5s5.59 12.5 12.5 12.5 12.5-5.59 12.5-12.5-5.59-12.5-12.5-12.5z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '400px 400px',
              }}
            />

            {/* Floating Gradient Orbs */}
            <motion.div
              className="absolute top-10 sm:top-16 lg:top-20 left-4 sm:left-8 lg:left-10 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-gradient-to-br from-primary-500/20 to-pink-500/20 rounded-full blur-3xl"
              animate={{
                x: [0, 50, 0],
                y: [0, 30, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute bottom-10 sm:bottom-16 lg:bottom-20 right-4 sm:right-8 lg:right-10 w-40 h-40 sm:w-60 sm:h-60 lg:w-80 lg:h-80 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full blur-3xl"
              animate={{
                x: [0, -50, 0],
                y: [0, -30, 0],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute top-1/2 left-1/2 w-48 h-48 sm:w-60 sm:h-60 lg:w-72 lg:h-72 bg-gradient-to-br from-purple-500/15 to-primary-500/15 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
              animate={{
                x: [0, 30, -30, 0],
                y: [0, -20, 20, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 lg:py-16 relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                    <motion.div
                      animate={{
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-primary-400" />
                    </motion.div>
                    <span className="text-base sm:text-lg font-semibold">Happy Moments</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    Create beautiful invitations for life's special moments.
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <h3 className="font-semibold mb-4 sm:mb-6 text-base sm:text-lg bg-gradient-to-r from-primary-400 to-pink-400 bg-clip-text text-transparent">
                    Product
                  </h3>
                  <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                    <li>
                      <Link to="/">
                        <motion.span
                          className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                          whileHover={{ x: 4 }}
                        >
                          <motion.span
                            className="w-0 h-0.5 bg-gradient-to-r from-primary-400 to-pink-400 mr-0 group-hover:mr-2 group-hover:w-2 transition-all duration-300"
                          />
                          Features
                        </motion.span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/invitations">
                        <motion.span
                          className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                          whileHover={{ x: 4 }}
                        >
                          <motion.span
                            className="w-0 h-0.5 bg-gradient-to-r from-primary-400 to-pink-400 mr-0 group-hover:mr-2 group-hover:w-2 transition-all duration-300"
                          />
                          Templates
                        </motion.span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/gifts">
                        <motion.span
                          className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                          whileHover={{ x: 4 }}
                        >
                          <motion.span
                            className="w-0 h-0.5 bg-gradient-to-r from-primary-400 to-pink-400 mr-0 group-hover:mr-2 group-hover:w-2 transition-all duration-300"
                          />
                          Return Gifts
                        </motion.span>
                      </Link>
                    </li>
                  </ul>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <h3 className="font-semibold mb-4 sm:mb-6 text-base sm:text-lg bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                    Company
                  </h3>
                  <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                    <li>
                      <Link to="/">
                        <motion.span
                          className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                          whileHover={{ x: 4 }}
                        >
                          <motion.span
                            className="w-0 h-0.5 bg-gradient-to-r from-pink-400 to-purple-400 mr-0 group-hover:mr-2 group-hover:w-2 transition-all duration-300"
                          />
                          About
                        </motion.span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/">
                        <motion.span
                          className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                          whileHover={{ x: 4 }}
                        >
                          <motion.span
                            className="w-0 h-0.5 bg-gradient-to-r from-pink-400 to-purple-400 mr-0 group-hover:mr-2 group-hover:w-2 transition-all duration-300"
                          />
                          Contact
                        </motion.span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/">
                        <motion.span
                          className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                          whileHover={{ x: 4 }}
                        >
                          <motion.span
                            className="w-0 h-0.5 bg-gradient-to-r from-pink-400 to-purple-400 mr-0 group-hover:mr-2 group-hover:w-2 transition-all duration-300"
                          />
                          Privacy
                        </motion.span>
                      </Link>
                    </li>
                  </ul>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <h3 className="font-semibold mb-4 sm:mb-6 text-base sm:text-lg bg-gradient-to-r from-purple-400 to-primary-400 bg-clip-text text-transparent">
                    Support
                  </h3>
                  <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                    <li>
                      <Link to="/">
                        <motion.span
                          className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                          whileHover={{ x: 4 }}
                        >
                          <motion.span
                            className="w-0 h-0.5 bg-gradient-to-r from-purple-400 to-primary-400 mr-0 group-hover:mr-2 group-hover:w-2 transition-all duration-300"
                          />
                          Help Center
                        </motion.span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/">
                        <motion.span
                          className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                          whileHover={{ x: 4 }}
                        >
                          <motion.span
                            className="w-0 h-0.5 bg-gradient-to-r from-purple-400 to-primary-400 mr-0 group-hover:mr-2 group-hover:w-2 transition-all duration-300"
                          />
                          FAQs
                        </motion.span>
                      </Link>
                    </li>
                  </ul>
                </motion.div>
              </div>
              {/* Bottom Border with Gradient */}
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-6 sm:mt-8 lg:mt-12 pt-6 sm:pt-8 border-t border-gray-700/50 relative"
              >
                {/* Animated Gradient Line */}
                <motion.div
                  className="absolute top-0 left-0 h-0.5 bg-gradient-to-r from-primary-500 via-pink-500 to-purple-500"
                  initial={{ width: '0%' }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    width: { duration: 1, delay: 0.6 },
                    backgroundPosition: {
                      duration: 3,
                      repeat: Infinity,
                      ease: 'linear',
                    },
                  }}
                  style={{
                    backgroundSize: '200% 200%',
                  }}
                />

                <div className="text-center px-2">
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="text-xs sm:text-sm text-gray-400"
                  >
                    © 2024 Happy Moments. All rights reserved.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="text-[10px] sm:text-xs text-gray-500 mt-1.5 sm:mt-2"
                  >
                    Made with <span className="text-primary-400">❤️</span> for your special moments
                  </motion.p>
                </div>
              </motion.div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
