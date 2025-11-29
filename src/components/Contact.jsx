"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useActiveContext } from "./ActiveSectionContext";

export default function ContactWithSmartIDCard() {
    const { setActiveSection } = useActiveContext();
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    const cardControls = useAnimation();
    const stringControls = useAnimation();
    const containerRef = useRef(null);

    const [showCard, setShowCard] = useState(false);
    const [cardPos, setCardPos] = useState({ x: 0, y: 0 });

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted", formData);
        // Implement kirim ke backend/email/etc.
    };

    useEffect(() => {
        const stored = localStorage.getItem("cardPos");
        if (stored) {
            setCardPos(JSON.parse(stored));
        }
    }, []);

    useEffect(() => {
        if (inView) setActiveSection("contact");
    }, [inView, setActiveSection]);

    useEffect(() => {
        if (showCard) {
            cardControls.start({ opacity: 1, y: 0 });
            stringControls.start({
                rotate: [0, 3, -3, 3, 0],
                transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            });
        } else {
            cardControls.start({ opacity: 0, y: 50 });
            stringControls.stop();
        }
    }, [showCard]);

    const handleDragEnd = (_, info) => {
        const { x, y } = info.point;
        setCardPos({ x, y });
        localStorage.setItem("cardPos", JSON.stringify({ x, y }));
    };

    return (
        <section id="contact" className="py-20" ref={ref}>
            <div className="container mx-auto px-4">
                <motion.h2
                    className="text-3xl md:text-4xl font-bold mb-12 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    Get In <span className="gradient-text">Touch</span>
                </motion.h2>

                <div className="flex flex-col md:flex-row items-start gap-10">
                    <motion.div
                        className="md:w-1/2 flex flex-col items-center"
                        initial={{ opacity: 0, x: -30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 1 }}
                    >
                        <button
                            onClick={() => setShowCard((prev) => !prev)}
                            className="mb-8 bg-transparent hover:bg-transparent text-white px-6 py-3 rounded-lg shadow-lg transition"
                        >
                            {showCard ? "Sembunyikan ID Card" : "Tampilkan ID Card"}
                        </button>

                        {showCard && (
                            <div
                                ref={containerRef}
                                className="relative w-full max-w-[400px] h-[400px] flex flex-col items-center"
                            >
                                <motion.div
                                    className="w-1 h-24 bg-gray-400 rounded-full dark:bg-gray-600"
                                    animate={stringControls}
                                    style={{ transformOrigin: "top center" }}
                                />

                                <motion.div
                                    drag
                                    dragConstraints={containerRef}
                                    dragElastic={0.2}
                                    onDragEnd={handleDragEnd}
                                    initial={{ opacity: 0, y: 50, scale: 0.8 }}
                                    animate={{ ...cardControls, x: cardPos.x, y: cardPos.y }}
                                    whileTap={{ scale: 1.05 }}
                                    className="mt-2 w-72 p-6 rounded-xl shadow-xl border border-white/20 bg-white/10 backdrop-blur-md dark:bg-white/10 dark:border-white/20"
                                    style={{
                                        cursor: "grab",
                                        touchAction: "none",
                                    }}
                                >
                                    <h2 className="text-2xl font-semibold mb-4 text-center text-gray-800 dark:text-white">
                                        My Profil
                                    </h2>
                                    <div className="flex items-center gap-4">
                                        <img
                                            src="public/me.jpg"
                                            alt="profile"
                                            className="w-20 h-20 rounded-full object-cover shadow-md"
                                        />
                                        <div>
                                            <p className="font-medium text-gray-700 dark:text-gray-200">
                                                Adi Permana Saputra
                                            </p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                                Web Developer
                                            </p>
                                        </div>

                                    </div>
                                    <div className=" rounded-xl shadow-lg w-full max-w-md mt-10">
                                        <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                                        <div className="space-y-6">
                                            <ContactItem icon="📞" label="Phone" value="+6281334839279" />
                                            <ContactItem icon="✉️" label="Email" value="adiemokonkz16@gmail.com" />
                                            <ContactItem icon="📍" label="Location" value="Pamekasan" />
                                        </div>
                                        <h3 className="text-xl font-semibold mt-8 mb-4">Follow Me</h3>
                                        <div className="flex space-x-4">
                                            {["GitHub", "LinkedIn", "Twitter"].map((item) => (
                                                <a
                                                    key={item}
                                                    href="#"
                                                    className="text-gray-400 hover:text-white"
                                                >
                                                    {item}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        )}
                    </motion.div>

                    {/* Kanan: Formulir */}
                    <motion.div
                        className="md:w-1/2"
                        initial={{ opacity: 0, x: 30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <div className="bg-slate-800/50 rounded-xl p-8 shadow-lg border border-white/20 backdrop-blur-md dark:bg-white/10 dark:border-white/20">
                            <h3 className="text-2xl font-semibold mb-6">Send Me a Message</h3>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {["name", "email", "subject"].map((field) => (
                                    <div key={field}>
                                        <label
                                            htmlFor={field}
                                            className="block text-gray-400 mb-2 capitalize"
                                        >
                                            {field}
                                        </label>
                                        <input
                                            id={field}
                                            type={field === "email" ? "email" : "text"}
                                            className="w-full border border-white/20 bg-white/10 backdrop-blur-md dark:bg-white/10 dark:border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none"
                                            placeholder={`Your ${field}`}
                                            value={formData[field]}
                                            onChange={handleChange}
                                        />
                                    </div>
                                ))}
                                <div>
                                    <label htmlFor="message" className="block text-gray-400 mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        rows={4}
                                        className="w-full border border-white/20 bg-white/10 backdrop-blur-md dark:bg-white/10 dark:border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none"
                                        placeholder="Your message"
                                        value={formData.message}
                                        onChange={handleChange}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="bg-sky-500 hover:bg-sky-600 transition-colors px-6 py-3 rounded-lg text-white font-semibold w-full"
                                >
                                    Send
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

function ContactItem({ icon, label, value }) {
    return (
        <div className="flex items-start space-x-4">
            <div className="w-12 h-12 flex items-center justify-center bg-sky-500/20 rounded-lg">
                {icon}
            </div>
            <div>
                <h4 className="text-gray-400 mb-1">{label}</h4>
                <p>{value}</p>
            </div>
        </div>
    );
}
