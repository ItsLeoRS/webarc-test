import styles from './Footer.module.css';

const footerLinks = {
    company: [
        { label: 'About Us', href: '#about' },
        { label: 'Our Work', href: '#work' },
        { label: 'Services', href: '#services' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Blog', href: '#blog' },
        { label: 'Contact', href: '#contact' },
    ],
    services: [
        { label: 'Web Development', href: '#services' },
        { label: 'UI/UX Design', href: '#services' },
        { label: 'E-commerce', href: '#services' },
        { label: 'Mobile Apps', href: '#services' },
        { label: 'SEO', href: '#services' },
    ],
    legal: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Cookie Policy', href: '/cookies' },
    ],
};

const socialLinks = [
    {
        label: 'Twitter',
        href: 'https://twitter.com/webarc',
        icon: (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 5.5C17.4 5.8 16.8 5.9 16.1 6C16.8 5.6 17.4 5 17.6 4.2C17 4.6 16.3 4.9 15.5 5C14.9 4.4 14.1 4 13.2 4C11.5 4 10.1 5.5 10.1 7.3C10.1 7.6 10.1 7.8 10.2 8C7.5 7.9 5.1 6.5 3.5 4.6C3.2 5.1 3 5.7 3 6.4C3 7.6 3.6 8.7 4.5 9.3C4 9.3 3.5 9.1 3 8.9C3 10.5 4.1 11.8 5.5 12.1C5.2 12.2 4.8 12.2 4.5 12.2C4.3 12.2 4 12.2 3.8 12.1C4.3 13.5 5.5 14.5 7 14.5C5.8 15.5 4.3 16 2.6 16C2.3 16 2 16 1.7 16C3.3 17 5.1 17.6 7.1 17.6C13.2 17.6 16.5 12.2 16.5 7.6V7.2C17.2 6.7 17.7 6.1 18 5.5Z" fill="currentColor" />
            </svg>
        ),
    },
    {
        label: 'LinkedIn',
        href: 'https://linkedin.com/company/webarc',
        icon: (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.5 3C3.7 3 3 3.7 3 4.5C3 5.3 3.7 6 4.5 6C5.3 6 6 5.3 6 4.5C6 3.7 5.3 3 4.5 3ZM3 8V17H6V8H3ZM8 8V17H11V12C11 10.9 11.9 10 13 10C14.1 10 15 10.9 15 12V17H18V11.5C18 9 16 7 13.5 7C12.3 7 11.2 7.5 10.5 8.3L11 8H8Z" fill="currentColor" />
            </svg>
        ),
    },
    {
        label: 'Instagram',
        href: 'https://instagram.com/webarc',
        icon: (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="2" />
                <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
                <circle cx="14.5" cy="5.5" r="1" fill="currentColor" />
            </svg>
        ),
    },
    {
        label: 'GitHub',
        href: 'https://github.com/webarc',
        icon: (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M10 2C5.6 2 2 5.6 2 10C2 13.4 4.1 16.3 7.1 17.4C7.5 17.5 7.6 17.2 7.6 17V15.5C5.4 16 4.9 14.4 4.9 14.4C4.5 13.5 4 13.2 4 13.2C3.2 12.7 4 12.7 4 12.7C4.8 12.8 5.3 13.6 5.3 13.6C6 14.8 7.2 14.5 7.6 14.2C7.7 13.7 7.9 13.4 8.1 13.2C6.4 13 4.6 12.3 4.6 9.4C4.6 8.5 4.9 7.8 5.3 7.2C5.2 7 4.9 6.2 5.4 5.1C5.4 5.1 6.1 4.9 7.6 5.9C8.2 5.7 8.9 5.6 9.5 5.6C10.1 5.6 10.8 5.7 11.4 5.9C12.9 4.9 13.6 5.1 13.6 5.1C14.1 6.2 13.8 7 13.7 7.2C14.2 7.8 14.5 8.5 14.5 9.4C14.5 12.3 12.7 13 11 13.2C11.3 13.5 11.5 14 11.5 14.7V17C11.5 17.3 11.6 17.5 12 17.4C15 16.3 17 13.4 17 10C18 5.6 14.4 2 10 2Z" fill="currentColor" />
            </svg>
        ),
    },
];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <a href="/" className={styles.logo}>
                            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="32" height="32" rx="8" fill="#FF7023" />
                                <path d="M8 22L12 10H14L18 22H16L15 19H11L10 22H8ZM11.5 17H14.5L13 12.5L11.5 17Z" fill="white" />
                                <path d="M19 10H21V20H25V22H19V10Z" fill="white" />
                            </svg>
                            <span>Webarc</span>
                        </a>
                        <p className={styles.tagline}>
                            Building exceptional digital experiences for startups and enterprises.
                        </p>
                        <div className={styles.social}>
                            {socialLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className={styles.socialLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={link.label}
                                >
                                    {link.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className={styles.links}>
                        <h4 className={styles.linksTitle}>Company</h4>
                        <ul className={styles.linksList}>
                            {footerLinks.company.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href}>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.links}>
                        <h4 className={styles.linksTitle}>Services</h4>
                        <ul className={styles.linksList}>
                            {footerLinks.services.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href}>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.links}>
                        <h4 className={styles.linksTitle}>Legal</h4>
                        <ul className={styles.linksList}>
                            {footerLinks.legal.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href}>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © {currentYear} Webarc. All rights reserved.
                    </p>
                    <p className={styles.made}>
                        Made with ♥ for startups worldwide
                    </p>
                </div>
            </div>
        </footer>
    );
}
