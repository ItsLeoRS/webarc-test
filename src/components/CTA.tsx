'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './CTA.module.css';

export default function CTA() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="contact" className={`section ${styles.cta}`} ref={ref}>
            <div className={styles.glowEffect}></div>
            <div className="container">
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.label}>Ready to Start?</span>
                    <h2 className={styles.title}>
                        Got a concept?<br />
                        <span className={styles.highlight}>Let's build it right.</span>
                    </h2>
                    <p className={styles.description}>
                        Transform your vision into a stunning digital experience.
                        Schedule a free consultation and let's discuss your project.
                    </p>

                    <div className={styles.actions}>
                        <a href="mailto:hello@webarc.dev" className="btn btn-primary">
                            Get in Touch
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                        <a href="#work" className="btn btn-secondary">
                            View Our Work
                        </a>
                    </div>

                    <div className={styles.features}>
                        <div className={styles.feature}>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3 10L7.5 14.5L17 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Free Consultation
                        </div>
                        <div className={styles.feature}>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3 10L7.5 14.5L17 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            48h Response
                        </div>
                        <div className={styles.feature}>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3 10L7.5 14.5L17 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            No Commitment
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
