'use client';

import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'Work', href: '#work' },
        { label: 'Services', href: '#services' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Blog', href: '#blog' },
        { label: 'About', href: '#about' },
    ];

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.navContainer}`}>
                <a href="/" className={styles.logo}>
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="32" height="32" rx="8" fill="#FF7023" />
                        <path d="M8 22L12 10H14L18 22H16L15 19H11L10 22H8ZM11.5 17H14.5L13 12.5L11.5 17Z" fill="white" />
                        <path d="M19 10H21V20H25V22H19V10Z" fill="white" />
                    </svg>
                    <span>Webarc</span>
                </a>

                <div className={styles.navLinks}>
                    {navLinks.map((link) => (
                        <a key={link.label} href={link.href} className={styles.navLink}>
                            {link.label}
                        </a>
                    ))}
                </div>

                <a href="#contact" className="btn btn-primary">
                    Get Started
                </a>

                <button
                    className={styles.mobileMenu}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`${styles.mobileNav} ${mobileMenuOpen ? styles.open : ''}`}>
                {navLinks.map((link) => (
                    <a
                        key={link.label}
                        href={link.href}
                        className={styles.mobileNavLink}
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        {link.label}
                    </a>
                ))}
                <a href="#contact" className="btn btn-primary" style={{ marginTop: '16px' }}>
                    Get Started
                </a>
            </div>
        </nav>
    );
}
