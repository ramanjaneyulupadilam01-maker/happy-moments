import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, CheckCircle, ShieldCheck, Lock } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';

export default function PaymentGateway() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        cardNumber: '',
        cardName: '',
        expiry: '',
        cvc: '',
    });
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handlePayment = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);

            // Navigate to dashboard 
            setTimeout(() => {
                navigate('/dashboard');
            }, 2000);
        }, 2000);
    };

    if (isSuccess) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center max-w-md w-full"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                        <CheckCircle className="w-12 h-12 text-green-600" />
                    </motion.div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Payment Successful!</h2>
                    <p className="text-gray-600 mb-8">
                        Your event has been created successfully. Redirecting to your dashboard...
                    </p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
            <ProgressBar current={5} total={5} />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    Complete Your Purchase
                </h1>
                <p className="text-lg text-gray-600">
                    Secure payment via Happy Moments
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="lg:col-span-2"
                >
                    <Card>
                        <form onSubmit={handlePayment} className="space-y-6">
                            <div className="flex items-center space-x-2 text-gray-600 mb-6 border-b border-gray-100 pb-4">
                                <ShieldCheck className="w-5 h-5 text-green-500" />
                                <span className="text-sm font-medium">100% Secure Encrypted Transaction</span>
                            </div>

                            <Input
                                label="Cardholder Name"
                                placeholder="Name on card"
                                value={formData.cardName}
                                onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                                required
                            />

                            <Input
                                label="Card Number"
                                placeholder="0000 0000 0000 0000"
                                value={formData.cardNumber}
                                onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                                maxLength={19}
                                required
                            />

                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Expiry Date"
                                    placeholder="MM/YY"
                                    value={formData.expiry}
                                    onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                                    maxLength={5}
                                    required
                                />
                                <Input
                                    label="CVC"
                                    placeholder="123"
                                    type="password"
                                    value={formData.cvc}
                                    onChange={(e) => setFormData({ ...formData, cvc: e.target.value })}
                                    maxLength={4}
                                    required
                                />
                            </div>

                            <div className="pt-6">
                                <Button
                                    type="submit"
                                    fullWidth
                                    disabled={isProcessing}
                                    className="h-14 text-lg bg-gray-900 hover:bg-gray-800 text-white"
                                >
                                    {isProcessing ? (
                                        <span className="flex items-center">
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                                                className="mr-2"
                                            >
                                                <Lock className="w-5 h-5" />
                                            </motion.div>
                                            Processing...
                                        </span>
                                    ) : (
                                        <span className="flex items-center">
                                            <CreditCard className="w-5 h-5 mr-2" /> Pay Now
                                        </span>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 sticky top-24">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
                        <div className="space-y-4 text-sm mb-6">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Premium Event Package</span>
                                <span className="font-medium">$99.00</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Custom Domain</span>
                                <span className="font-medium">$15.00</span>
                            </div>
                            <div className="border-t border-gray-200 pt-4 flex justify-between">
                                <span className="font-bold text-gray-900">Total</span>
                                <span className="font-bold text-2xl text-primary-600">$114.00</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
