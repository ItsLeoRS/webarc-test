'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Pricing.module.css';

const plans = [
    {
        name: 'Starter',
        price: '$2,999',
        description: 'Perfect for small projects and MVPs',
        features: [
            'Single page website',
            'Responsive design',
            'Basic SEO setup',
            '2 rounds of revisions',
            '2 weeks delivery',
            '30 days support',
        ],
        cta: 'Get Started',
        popular: false,
    },
    {
        name: 'Professional',
        price: '$7,999',
        description: 'Best for growing startups and businesses',
        features: [
            'Up to 10 pages',
            'Custom UI/UX design',
            'Advanced animations',
            'CMS integration',
            'Full SEO optimization',
            'Unlimited revisions',
            '4-6 weeks delivery',
            '90 days support',
        ],
        cta: 'Get Started',
        popular: true,
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        description: 'For complex, large-scale applications',
        features: [
            'Unlimited pages',
            'Custom development',
            'API integrations',
            'Database setup',
            'Authentication system',
            'Payment integration',
            'DevOps & deployment',
            'Priority 24/7 support',
        ],
        cta: 'Contact Us',
        popular: false,
    },
];

export default function Pricing() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="pricing" className={`section ${styles.pricing}`} ref={ref}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Pricing</span>
                    <h2 className="section-title">Simple, Transparent Pricing</h2>
                    <p className="section-description">
                        Choose the plan that fits your needs. All plans include dedicated support.
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            className={`${styles.card} ${plan.popular ? styles.popular : ''}`}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            {plan.popular && (
                                <div className={styles.badge}>Most Popular</div>
                            )}
                            <h3 className={styles.planName}>{plan.name}</h3>
                            <div className={styles.price}>
                                <span className={styles.priceValue}>{plan.price}</span>
                                {plan.price !== 'Custom' && <span className={styles.priceLabel}>/ project</span>}
                            </div>
                            <p className={styles.planDescription}>{plan.description}</p>

                            <ul className={styles.features}>
                                {plan.features.map((feature) => (
                                    <li key={feature} className={styles.feature}>
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="#contact"
                                className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'} ${styles.cta}`}
                            >
                                {plan.cta}
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
