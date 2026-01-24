import type { Metadata } from 'next';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import './globals.css';

export const metadata: Metadata = {
    title: 'Webarc - Web Development Studio for Modern Startups',
    description: 'We design and build exceptional digital experiences for AI, SaaS, and tech startups. Transform your vision into a stunning, high-converting website.',
    keywords: ['web development', 'web design', 'startup', 'SaaS', 'UI/UX', 'digital agency'],
    authors: [{ name: 'Webarc' }],
    openGraph: {
        title: 'Webarc - Web Development Studio for Modern Startups',
        description: 'We design and build exceptional digital experiences for AI, SaaS, and tech startups.',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <SmoothScroll>
                    <CustomCursor />
                    {children}
                </SmoothScroll>
            </body>
        </html>
    );
}
