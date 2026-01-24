import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustedBy from '@/components/TrustedBy';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Process from '@/components/Process';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';

export default function Home() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <AnimatedSection>
                    <TrustedBy />
                </AnimatedSection>
                <AnimatedSection delay={0.1}>
                    <Portfolio />
                </AnimatedSection>
                <AnimatedSection delay={0.1}>
                    <Services />
                </AnimatedSection>
                <AnimatedSection delay={0.1}>
                    <Process />
                </AnimatedSection>
                <AnimatedSection delay={0.1}>
                    <Pricing />
                </AnimatedSection>
                <AnimatedSection delay={0.1}>
                    <FAQ />
                </AnimatedSection>
                <AnimatedSection delay={0.1}>
                    <CTA />
                </AnimatedSection>
            </main>
            <Footer />
        </>
    );
}
