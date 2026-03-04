import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Star, Play, Gift, Heart, Home, Package, Check } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const categories = [
    { id: 'all', label: 'All Items', icon: ShoppingBag },
    { id: 'wedding', label: 'Wedding', icon: Heart },
    { id: 'birthday', label: 'Birthday', icon: Gift },
    { id: 'themes', label: 'Themes', icon: Star },
    { id: 'return-gifts', label: 'Return Gifts', icon: Package },
    { id: 'home', label: 'Home Decor', icon: Home },
];

const mockProducts = [
    {
        id: '1',
        name: 'Netflix Cinematic Wedding Theme',
        category: 'themes',
        price: 199.99,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&q=80',
        description: 'A cinematic Netflix-style theme for your special day. Includes specialized invitation cards and matching decor layouts.',
        badge: 'Bestseller'
    },
    {
        id: '2',
        name: 'Netflix Blockbuster Birthday',
        category: 'themes',
        price: 149.99,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86faa3?w=800&q=80',
        description: 'Make their birthday blockbuster! Includes "Now Streaming" posters and VIP passes.',
        badge: 'Trending'
    },
    {
        id: '3',
        name: 'Royal Gold Invitations',
        category: 'wedding',
        price: 79.99,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=80',
        description: 'Premium gold-foiled event invitations with elegant typography and custom envelopes.',
    },
    {
        id: '4',
        name: 'Rose Gold Return Gift Box',
        category: 'return-gifts',
        price: 49.99,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80',
        description: 'Beautifully packaged gift sets for your guests with artisan chocolates and personalized notes.',
        badge: 'Popular'
    },
    {
        id: '5',
        name: 'Fairy Lights Home Decor Kit',
        category: 'home',
        price: 39.99,
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80',
        description: 'Transform your living room for any small gathering with these warm LED fairy lights.',
    },
    {
        id: '6',
        name: 'Pastel Balloon Arch Kit',
        category: 'birthday',
        price: 29.99,
        rating: 4.5,
        image: 'https://images.unsplash.com/photo-1608906560965-05e8bfb51201?w=800&q=80',
        description: 'Create a stunning entrance or photo backdrop with 100+ pastel balloons.',
    },
    {
        id: '7',
        name: 'Boho Chic Wedding Setup',
        category: 'wedding',
        price: 299.99,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80',
        description: 'Complete bohemian floral setups including dreamcatchers, pampas grass, and rustic signs.',
    },
    {
        id: '8',
        name: 'Customized Silver Coins',
        category: 'return-gifts',
        price: 129.99,
        rating: 5.0,
        image: 'https://images.unsplash.com/photo-1610384104075-e05c8cf200c3?w=800&q=80',
        description: 'Pure silver coins engraved with your event date and names wrapped in velvet boxes.',
        badge: 'Premium'
    }
];

export default function Shopping() {
    const [activeCategory, setActiveCategory] = useState('all');
    const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

    const filteredProducts = mockProducts.filter(
        (product) => activeCategory === 'all' ? true : product.category === activeCategory
    );

    const handleAddToCart = (id: string) => {
        setAddedIds(prev => ({ ...prev, [id]: true }));
        setTimeout(() => {
            setAddedIds(prev => ({ ...prev, [id]: false }));
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header section */}
            <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-sm mt-16 sm:mt-0">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between py-4 gap-4">
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                            <ShoppingBag className="w-6 h-6 mr-2 text-primary-500" />
                            Event Shop
                        </h1>
                        <div className="flex space-x-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide w-full sm:w-auto">
                            {categories.map((category) => {
                                const Icon = category.icon;
                                const isActive = activeCategory === category.id;
                                return (
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        key={category.id}
                                        onClick={() => setActiveCategory(category.id)}
                                        className={`flex items-center whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive
                                            ? 'bg-primary-500 text-white shadow-md'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        <Icon className={`w-4 h-4 mr-2 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                                        {category.label}
                                    </motion.button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 flex-1 w-full">
                {/* Netflix Theme Cinematic Hero */}
                <AnimatePresence>
                    {(activeCategory === 'themes' || activeCategory === 'all') && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                            className="mb-12 relative rounded-3xl overflow-hidden shadow-2xl h-[400px] sm:h-[500px]"
                        >
                            <div className="absolute inset-0 bg-black">
                                <motion.img
                                    initial={{ scale: 1.1 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
                                    src="https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=1600&q=80"
                                    alt="Netflix Theme Background"
                                    className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                                />
                                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/80 to-transparent" />
                            </div>

                            <div className="relative z-10 h-full flex flex-col justify-end p-8 sm:p-12 text-white">
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="flex items-center space-x-2 text-red-600 font-bold tracking-widest text-sm mb-4 uppercase"
                                >
                                    <Play className="w-4 h-4 fill-current" />
                                    <span>Trending Now</span>
                                </motion.div>
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-4xl sm:text-6xl font-extrabold mb-4 drop-shadow-lg"
                                >
                                    The Netflix Theme
                                </motion.h2>
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-lg sm:text-xl text-gray-300 max-w-2xl mb-8"
                                >
                                    Streamline your event with our cinematic Netflix-inspired themes. Perfect for Weddings and Birthdays. Fully customizable with red carpet elements.
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="flex flex-wrap gap-4"
                                >
                                    <Button className="bg-white text-black hover:bg-gray-200 px-8">
                                        <Play className="w-5 h-5 mr-2 fill-current" /> Explore Themes
                                    </Button>
                                    <Button variant="outline" className="border-white text-white hover:bg-white/20">
                                        <Package className="w-5 h-5 mr-2" /> View Details
                                    </Button>
                                </motion.div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product) => (
                            <motion.div
                                key={product.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                transition={{ duration: 0.3 }}
                                whileHover={{ y: -10 }}
                                className="h-full"
                            >
                                <Card hover className="h-full flex flex-col overflow-hidden p-0 group border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
                                    <div className="relative h-48 sm:h-56 xl:h-64 overflow-hidden bg-gray-100">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                                        />
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                                        {product.badge && (
                                            <motion.div
                                                initial={{ x: 20, opacity: 0 }}
                                                animate={{ x: 0, opacity: 1 }}
                                                className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg"
                                            >
                                                {product.badge}
                                            </motion.div>
                                        )}
                                    </div>
                                    <div className="p-5 xl:p-6 flex flex-col flex-1 bg-white relative">
                                        <div className="flex justify-between items-start mb-3 gap-2">
                                            <h3 className="text-lg font-bold text-gray-900 leading-tight">
                                                {product.name}
                                            </h3>
                                            <div className="flex items-center shrink-0 bg-yellow-50 px-2 py-1 rounded-md text-sm font-bold text-yellow-700 border border-yellow-100">
                                                <Star className="w-3.5 h-3.5 fill-current mr-1 text-yellow-500" />
                                                {product.rating}
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-500 mb-6 flex-1 leading-relaxed">
                                            {product.description}
                                        </p>
                                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100/60">
                                            <span className="text-2xl font-extrabold text-gray-900">
                                                ${product.price}
                                            </span>
                                            <motion.div whileTap={{ scale: 0.9 }}>
                                                <Button
                                                    size="sm"
                                                    onClick={() => handleAddToCart(product.id)}
                                                    className={`transition-colors duration-300 ${addedIds[product.id] ? 'bg-green-500 hover:bg-green-600 border-green-500 text-white' : ''}`}
                                                    variant={addedIds[product.id] ? 'primary' : 'outline'}
                                                >
                                                    {addedIds[product.id] ? (
                                                        <span className="flex items-center"><Check className="w-4 h-4 mr-1" /> Added</span>
                                                    ) : (
                                                        'Add to Cart'
                                                    )}
                                                </Button>
                                            </motion.div>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {filteredProducts.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="w-full py-20 text-center"
                    >
                        <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900">No products found</h3>
                        <p className="text-gray-500">Try selecting a different category.</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
