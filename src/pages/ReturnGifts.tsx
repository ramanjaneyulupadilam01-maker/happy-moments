import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useEvent } from '../context/EventContext';
import Button from '../components/Button';
import Card from '../components/Card';
import { GiftItem } from '../types';

// Mock gift items
const mockGifts: GiftItem[] = [
  {
    id: '1',
    name: 'Premium Chocolate Box',
    description: 'Assorted premium chocolates in elegant packaging',
    price: 299,
    image: '🍫',
    category: 'Food',
    eventTypes: ['baby-shower', 'gender-reveal', 'first-birthday'],
  },
  {
    id: '2',
    name: 'Scented Candle Set',
    description: 'Luxury scented candles for a warm atmosphere',
    price: 499,
    image: '🕯️',
    category: 'Home',
    eventTypes: ['housewarming', 'other'],
  },
  {
    id: '3',
    name: 'Personalized Photo Frame',
    description: 'Custom photo frame with event details',
    price: 399,
    image: '🖼️',
    category: 'Personalized',
    eventTypes: ['first-birthday', 'baby-shower', 'cradle-ceremony'],
  },
  {
    id: '4',
    name: 'Gourmet Gift Hamper',
    description: 'Curated selection of gourmet treats',
    price: 799,
    image: '🎁',
    category: 'Food',
    eventTypes: ['housewarming', 'other'],
  },
  {
    id: '5',
    name: 'Baby Care Kit',
    description: 'Essential baby care products',
    price: 599,
    image: '👶',
    category: 'Baby',
    eventTypes: ['baby-shower', 'gender-reveal', 'cradle-ceremony'],
  },
  {
    id: '6',
    name: 'Decorative Plant',
    description: 'Beautiful indoor plant in decorative pot',
    price: 349,
    image: '🌱',
    category: 'Home',
    eventTypes: ['housewarming', 'other'],
  },
];

export default function ReturnGifts() {
  const { eventDetails, guests } = useEvent();
  const [cart, setCart] = useState<Record<string, number>>({});
  const [suggestedQuantity] = useState(
    Math.max(1, Math.floor((guests.filter((g) => g.status === 'will-attend').length || 1) * 0.8))
  );

  const eventType = eventDetails?.eventType || 'other';
  const availableGifts = mockGifts.filter(
    (gift) => gift.eventTypes.includes(eventType) || gift.eventTypes.includes('other')
  );

  const updateQuantity = (giftId: string, delta: number) => {
    setCart((prev) => {
      const current = prev[giftId] || 0;
      const newQuantity = Math.max(0, current + delta);
      if (newQuantity === 0) {
        const { [giftId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [giftId]: newQuantity };
    });
  };

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const totalPrice = Object.entries(cart).reduce(
    (sum, [giftId, qty]) => {
      const gift = mockGifts.find((g) => g.id === giftId);
      return sum + (gift?.price || 0) * qty;
    },
    0
  );

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Shop Return Gifts
        </h1>
        <p className="text-lg text-gray-600">
          Curated gifts perfect for your event
        </p>
      </motion.div>

      {/* Suggested Quantity Info */}
      <Card className="mb-8 bg-primary-50 border-primary-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-primary-900 mb-1">
              Suggested Quantity
            </h3>
            <p className="text-sm text-primary-700">
              Based on your confirmed guests, we suggest ordering {suggestedQuantity} gift{suggestedQuantity !== 1 ? 's' : ''}
            </p>
          </div>
          <ShoppingBag className="w-8 h-8 text-primary-600" />
        </div>
      </Card>

      {/* Gift Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {availableGifts.map((gift, index) => (
          <motion.div
            key={gift.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <Card hover>
              <div className="text-6xl text-center mb-4">{gift.image}</div>
              <h3 className="font-semibold text-lg mb-2">{gift.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{gift.description}</p>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xl font-bold text-primary-600">
                  ₹{gift.price}
                </span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {gift.category}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => updateQuantity(gift.id, -1)}
                    disabled={!cart[gift.id]}
                    className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-medium">
                    {cart[gift.id] || 0}
                  </span>
                  <button
                    onClick={() => updateQuantity(gift.id, 1)}
                    className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Cart Summary */}
      {totalItems > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky bottom-0 bg-white border-t border-gray-200 shadow-lg rounded-t-xl p-6"
        >
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Items</p>
              <p className="text-2xl font-bold text-gray-900">{totalItems}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Total Price</p>
              <p className="text-2xl font-bold text-primary-600">₹{totalPrice.toLocaleString()}</p>
            </div>
            <Button size="lg">
              <ShoppingCart className="w-5 h-5 mr-2 inline" />
              Proceed to Checkout
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

