import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Baby, Gift } from 'lucide-react';
import { useEvent } from '../context/EventContext';
import Button from '../components/Button';
import Card from '../components/Card';
import { GiftItem } from '../types';

// Mock registry items
const mockRegistryItems: GiftItem[] = [
  {
    id: 'r1',
    name: 'Baby Stroller',
    description: 'Premium 3-in-1 convertible stroller',
    price: 8999,
    image: '👶',
    category: 'Essentials',
    eventTypes: ['baby-shower', 'gender-reveal'],
  },
  {
    id: 'r2',
    name: 'Baby Clothes Set',
    description: 'Soft cotton baby clothes (0-6 months)',
    price: 1299,
    image: '👕',
    category: 'Clothing',
    eventTypes: ['baby-shower', 'gender-reveal'],
  },
  {
    id: 'r3',
    name: 'Baby Feeding Set',
    description: 'Complete feeding kit with bottles and accessories',
    price: 1999,
    image: '🍼',
    category: 'Feeding',
    eventTypes: ['baby-shower', 'gender-reveal'],
  },
  {
    id: 'r4',
    name: 'Baby Monitor',
    description: 'Smart baby monitor with video and audio',
    price: 4999,
    image: '📹',
    category: 'Safety',
    eventTypes: ['baby-shower', 'gender-reveal'],
  },
  {
    id: 'r5',
    name: 'Diaper Bag',
    description: 'Stylish and spacious diaper bag',
    price: 1499,
    image: '👜',
    category: 'Essentials',
    eventTypes: ['baby-shower', 'gender-reveal'],
  },
  {
    id: 'r6',
    name: 'Baby Toys Set',
    description: 'Educational and safe baby toys',
    price: 999,
    image: '🧸',
    category: 'Toys',
    eventTypes: ['baby-shower', 'gender-reveal'],
  },
];

export default function BabyRegistry() {
  const navigate = useNavigate();
  const { eventDetails } = useEvent();
  const [registryItems, setRegistryItems] = useState<string[]>([]);
  const [enableGiftCard, setEnableGiftCard] = useState(false);

  const eventType = eventDetails?.eventType;
  const isApplicable = eventType === 'gender-reveal' || eventType === 'baby-shower';

  if (!isApplicable) {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 text-center py-12">
        <Baby className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Baby Registry Not Available
        </h2>
        <p className="text-gray-600 mb-6">
          Baby Registry is only available for Gender Reveal and Baby Shower events.
        </p>
        <Button onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
      </div>
    );
  }

  const toggleRegistryItem = (itemId: string) => {
    setRegistryItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleSkip = () => {
    navigate('/dashboard');
  };

  const handleCreateRegistry = () => {
    // In production, this would create the registry
    navigate('/dashboard');
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Create Baby Registry
        </h1>
        <p className="text-lg text-gray-600">
          Let your guests know what you need for your little one
        </p>
      </motion.div>

      {/* Registry Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {mockRegistryItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <Card
              hover
              onClick={() => toggleRegistryItem(item.id)}
              className={`cursor-pointer ${
                registryItems.includes(item.id)
                  ? 'ring-2 ring-primary-500 border-primary-500'
                  : ''
              }`}
            >
              <div className="text-6xl text-center mb-4">{item.image}</div>
              <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-primary-600">
                  ₹{item.price.toLocaleString()}
                </span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {item.category}
                </span>
              </div>
              {registryItems.includes(item.id) && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="mt-4 text-center"
                >
                  <span className="text-primary-600 text-sm font-medium">✓ Added to Registry</span>
                </motion.div>
              )}
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Gift Card Option */}
      <Card className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg mb-1">Enable Digital Gift Card</h3>
            <p className="text-sm text-gray-600">
              Allow guests to contribute via digital gift cards if they prefer
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={enableGiftCard}
              onChange={(e) => setEnableGiftCard(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
          </label>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex justify-between">
        <Button variant="ghost" onClick={handleSkip}>
          Skip & Continue
        </Button>
        <Button onClick={handleCreateRegistry}>
          <Gift className="w-4 h-4 mr-2 inline" />
          Create Registry
        </Button>
      </div>
    </div>
  );
}

