import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const cards = [
    { id: "gender-reveal", name: "Unique", image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=80" },
    { id: "baby-shower", name: "Baby Shower", image: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&q=80" },
    { id: "first-birthday", name: "1st Birthday", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80" },
    { id: "cradle-ceremony", name: "Cradle Ceremony", image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&q=80" },
    { id: "housewarming", name: "Housewarming", image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80" },
    { id: "anniversary", name: "Anniversary", image: "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800&q=80" },
    { id: "engagement", name: "Engagement", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80" },
];

const RotatingGallery: React.FC = () => {
    const count = cards.length;
    const angle = 360 / count;
    const depth = count * 45;

    // 🔥 grows forever (no reset)
    const [step, setStep] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setStep((prev) => prev + 1);
        }, 1500);

        return () => clearInterval(interval);
    }, []);

    // ✅ continuous LEFT → RIGHT rotation
    const rotation = step * angle;

    // ✅ visible center card (modulo logic only here)
    const centerIndex = ((count - (step % count)) + count) % count;

    return (
        <section className="relative flex flex-col h-[680px] w-screen items-center justify-center overflow-hidden bg-gradient-to-br from-lime-100/50 via-white to-blue-100/50 left-1/2 -translate-x-1/2">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-40 -mt-20 text-center relative z-10"
            >
                <h2 className="text-4xl md:text-6xl font-black tracking-tight text-gray-900 mb-4">
                    Celebrate{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-pink-500 to-purple-500">
                        Every Moment
                    </span>
                </h2>
                <div className="h-1.5 w-24 bg-gradient-to-r from-primary-500 to-pink-500 mx-auto rounded-full" />
            </motion.div>

            <div
                className="relative h-[210px] w-[150px]"
                style={{
                    transformStyle: "preserve-3d",
                    transform: `perspective(1000px) rotateY(${rotation}deg)`,
                    transition: "transform 0.8s ease-in-out",
                }}
            >
                {cards.map((card, index) => {
                    const isActive = index === centerIndex;

                    return (
                        <span
                            key={card.id}
                            className="absolute top-0 left-0 h-full w-full"
                            style={{
                                transform: `rotateY(${index * angle}deg) translateZ(${depth}px)`,
                                WebkitBoxReflect:
                                    "below 2px linear-gradient(transparent, transparent, rgba(0,0,0,0.22))",
                            }}
                        >
                            <div className="relative h-full w-full rounded-xl overflow-hidden">
                                <img
                                    src={card.image}
                                    alt={card.name}
                                    className="h-full w-full object-cover"
                                />

                                {isActive && (
                                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                                        <span
                                            key={centerIndex}
                                            className="absolute left-1/2 -translate-x-1/2 text-white text-xl font-light tracking-wide animate-vertical-scroll"
                                            style={{
                                                textShadow: "0 4px 20px rgba(0,0,0,0.45)",
                                            }}
                                        >
                                            {card.name}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </span>
                    );
                })}
            </div>

            <style>
                {`
                @keyframes verticalScroll {
                    0% { top: 110%; opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { top: -30%; opacity: 0; }
                }

                .animate-vertical-scroll {
                    animation: verticalScroll 1.5s linear forwards;
                }
                `}
            </style>
        </section>
    );
};

export default RotatingGallery;
