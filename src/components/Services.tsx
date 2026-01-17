'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Services.module.css';

const services = [
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="6" width="24" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
                <path d="M4 10H28" stroke="currentColor" strokeWidth="2" />
                <path d="M12 26H20" stroke="currentColor" strokeWidth="2" />
                <path d="M16 22V26" stroke="currentColor" strokeWidth="2" />
            </svg>
        ),
        title: 'Web Development',
        description: 'Custom websites and web applications built with modern technologies like Next.js, React, and TypeScript for optimal performance.',
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="4" width="20" height="24" rx="2" stroke="currentColor" strokeWidth="2" />
                <path d="M10 10H22" stroke="currentColor" strokeWidth="2" />
                <path d="M10 14H18" stroke="currentColor" strokeWidth="2" />
                <circle cx="16" cy="22" r="2" stroke="currentColor" strokeWidth="2" />
            </svg>
        ),
        title: 'UI/UX Design',
        description: 'Beautiful, intuitive interfaces that delight users and drive conversions. From wireframes to polished designs.',
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 8H28V24H4V8Z" stroke="currentColor" strokeWidth="2" />
                <path d="M4 12H28" stroke="currentColor" strokeWidth="2" />
                <path d="M8 16H12" stroke="currentColor" strokeWidth="2" />
                <path d="M8 20H24" stroke="currentColor" strokeWidth="2" />
            </svg>
        ),
        title: 'E-commerce Solutions',
        description: 'Scalable online stores with seamless checkout, inventory management, and payment integration.',
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="2" />
                <path d="M16 10V16L20 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M26 6L28 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M6 6L4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
        ),
        title: 'Rapid Prototyping',
        description: 'Quick turnaround on MVPs and prototypes to validate your ideas and get to market faster.',
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 4L8 8V14C8 20.6274 11.3726 26 16 28C20.6274 26 24 20.6274 24 14V8L16 4Z" stroke="currentColor" strokeWidth="2" />
                <path d="M12 16L15 19L20 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        title: 'Maintenance & Support',
        description: '24/7 monitoring, regular updates, and dedicated support to keep your site running smoothly.',
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 4V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M16 24V28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M4 16H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M24 16H28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="2" />
            </svg>
        ),
        title: 'SEO & Performance',
        description: 'Optimization for search engines and lightning-fast load times to maximize your online visibility.',
    },
];

export default function Services() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="services" className={`section ${styles.services}`} ref={ref}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">What We Do</span>
                    <h2 className="section-title">Services & Solutions</h2>
                    <p className="section-description">
                        End-to-end web development services tailored for startups and growing businesses
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            className={styles.card}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <div className={styles.icon}>{service.icon}</div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardDescription}>{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
