'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import styles from './FAQ.module.css';

const faqs = [
    {
        question: 'How long does a typical project take?',
        answer: 'Project timelines vary based on complexity. A simple landing page takes 2-3 weeks, while a full web application can take 8-16 weeks. We\'ll provide a detailed timeline during our initial consultation.',
    },
    {
        question: 'What technologies do you use?',
        answer: 'We specialize in modern technologies like React, Next.js, TypeScript, Node.js, and various databases (PostgreSQL, MongoDB). We choose the best stack based on your project requirements.',
    },
    {
        question: 'Do you provide ongoing maintenance?',
        answer: 'Yes! All our plans include post-launch support. We also offer monthly maintenance packages for continuous updates, security patches, and feature enhancements.',
    },
    {
        question: 'Can you redesign our existing website?',
        answer: 'Absolutely. We can work with your existing codebase or build a completely new solution. We\'ll assess your current setup and recommend the best approach.',
    },
    {
        question: 'What\'s your payment structure?',
        answer: 'We typically work with a 50% upfront deposit and 50% upon project completion. For larger projects, we can arrange milestone-based payments.',
    },
    {
        question: 'Do you sign NDAs?',
        answer: 'Yes, we\'re happy to sign NDAs before discussing your project details. Client confidentiality is a top priority for us.',
    },
];

function FAQItem({ faq, isOpen, onToggle }: {
    faq: typeof faqs[0];
    isOpen: boolean;
    onToggle: () => void;
}) {
    return (
        <div className={`${styles.item} ${isOpen ? styles.open : ''}`}>
            <button className={styles.question} onClick={onToggle}>
                <span>{faq.question}</span>
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={styles.icon}
                >
                    <path
                        d="M5 8L10 13L15 8"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className={styles.answer}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <p>{faq.answer}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function FAQ() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className={`section ${styles.faq}`} ref={ref}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">FAQ</span>
                    <h2 className="section-title">Frequently Asked Questions</h2>
                    <p className="section-description">
                        Got questions? We've got answers.
                    </p>
                </motion.div>

                <motion.div
                    className={styles.list}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            faq={faq}
                            isOpen={openIndex === index}
                            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                        />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
