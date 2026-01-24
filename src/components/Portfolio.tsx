'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Portfolio.module.css';

const categories = ['All', 'Web Apps', 'E-commerce', 'SaaS', 'Landing Pages'];

const projects = [
    {
        id: 1,
        title: 'TechFlow Dashboard',
        category: 'Web Apps',
        description: 'A comprehensive analytics dashboard for SaaS companies with real-time data visualization.',
        image: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        stats: { duration: '8 weeks', increase: '+180%' },
    },
    {
        id: 2,
        title: 'NexGen Store',
        category: 'E-commerce',
        description: 'Modern e-commerce platform with AI-powered product recommendations and seamless checkout.',
        image: 'linear-gradient(135deg, #2d132c 0%, #801336 50%, #c72c41 100%)',
        stats: { duration: '12 weeks', increase: '+250%' },
    },
    {
        id: 3,
        title: 'Quantum Finance',
        category: 'SaaS',
        description: 'Financial management SaaS application with advanced reporting and forecasting.',
        image: 'linear-gradient(135deg, #004d40 0%, #00695c 50%, #00897b 100%)',
        stats: { duration: '16 weeks', increase: '+320%' },
    },
    {
        id: 4,
        title: 'Velocity AI',
        category: 'Landing Pages',
        description: 'High-converting landing page for an AI startup with stunning animations.',
        image: 'linear-gradient(135deg, #1a237e 0%, #283593 50%, #3949ab 100%)',
        stats: { duration: '4 weeks', increase: '+400%' },
    },
    {
        id: 5,
        title: 'CloudBase Platform',
        category: 'Web Apps',
        description: 'Cloud infrastructure management platform with intuitive UX and powerful features.',
        image: 'linear-gradient(135deg, #311b92 0%, #4527a0 50%, #512da8 100%)',
        stats: { duration: '10 weeks', increase: '+200%' },
    },
    {
        id: 6,
        title: 'DataSync Pro',
        category: 'SaaS',
        description: 'Enterprise data synchronization solution with real-time collaboration features.',
        image: 'linear-gradient(135deg, #bf360c 0%, #d84315 50%, #e64a19 100%)',
        stats: { duration: '14 weeks', increase: '+275%' },
    },
];

export default function Portfolio() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <section id="work" className={`section ${styles.portfolio}`} ref={ref}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Our Work</span>
                    <h2 className="section-title">Featured Projects</h2>
                    <p className="section-description">
                        Explore our portfolio of successful projects for startups and enterprises
                    </p>
                </motion.div>

                <motion.div
                    className={styles.tabsWrapper}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    <div className={styles.tabs}>
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`${styles.tab} ${activeCategory === category ? styles.active : ''}`}
                                onClick={() => setActiveCategory(category)}
                            >
                                {activeCategory === category && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className={styles.activeBackground}
                                        transition={{
                                            type: 'spring',
                                            stiffness: 380,
                                            damping: 30,
                                        }}
                                    />
                                )}
                                <span className={styles.tabText}>{category}</span>
                            </button>
                        ))}
                    </div>
                </motion.div>

                <div className={styles.grid}>
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            className={styles.card}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                        >
                            <div
                                className={styles.cardImage}
                                style={{ background: project.image }}
                            >
                                <div className={styles.cardOverlay}>
                                    <span className={styles.cardCategory}>{project.category}</span>
                                </div>
                            </div>
                            <div className={styles.cardContent}>
                                <h3 className={styles.cardTitle}>{project.title}</h3>
                                <p className={styles.cardDescription}>{project.description}</p>
                                <div className={styles.cardStats}>
                                    <div className={styles.stat}>
                                        <span className={styles.statValue}>{project.stats.duration}</span>
                                        <span className={styles.statLabel}>Duration</span>
                                    </div>
                                    <div className={styles.stat}>
                                        <span className={styles.statValue}>{project.stats.increase}</span>
                                        <span className={styles.statLabel}>Conversion</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
