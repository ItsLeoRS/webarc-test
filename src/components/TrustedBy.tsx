'use client';

import styles from './TrustedBy.module.css';

const logos = [
    { name: 'TechFlow', svg: 'TF' },
    { name: 'Velocity', svg: 'VL' },
    { name: 'Quantum', svg: 'QM' },
    { name: 'NexGen', svg: 'NG' },
    { name: 'CloudBase', svg: 'CB' },
    { name: 'DataSync', svg: 'DS' },
    { name: 'AIVenture', svg: 'AV' },
    { name: 'StartupX', svg: 'SX' },
];

export default function TrustedBy() {
    return (
        <section className={styles.trustedBy}>
            <div className="container">
                <p className={styles.label}>Trusted by innovative companies</p>
            </div>

            <div className={styles.marqueeContainer}>
                <div className={styles.marquee}>
                    {[...logos, ...logos].map((logo, index) => (
                        <div key={index} className={styles.logo}>
                            <div className={styles.logoIcon}>{logo.svg}</div>
                            <span>{logo.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
