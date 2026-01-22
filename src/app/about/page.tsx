import Button from "@/components/Button";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | Smiley Digital Agency",
    description: "We help local businesses get more customers online with professional web design and support.",
};

export default function AboutPage() {
    return (
        <div className="container section">
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontFamily: 'var(--font-outfit)', color: 'var(--secondary)' }}>
                        About Smiley Digital
                    </h1>
                </div>

                <div style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-outfit)', color: 'var(--primary)' }}>
                        Our Mission
                    </h2>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                        We believe every local business deserves a professional online presence. In today's digital world, your website is often the first interaction a customer has with your brand. We're here to make sure that first impression counts.
                    </p>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
                        Smiley Digital was founded to bridge the gap between expensive agencies and DIY website builders. We provide affordable, high-quality web design services specifically tailored for local businesses in Nigeria and beyond.
                    </p>
                </div>

                <div style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-outfit)', color: 'var(--primary)' }}>
                        Why "Smiley"?
                    </h2>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
                        Because good business should make you smile! We aim to take the stress out of technology. We handle the design, development, and hosting so you can focus on what you do best—running your business.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginTop: '4rem', textAlign: 'center' }}>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--secondary)' }}>Local Focus</h3>
                        <p style={{ color: 'var(--text-muted)' }}>We understand the local market.</p>
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--secondary)' }}>Results Driven</h3>
                        <p style={{ color: 'var(--text-muted)' }}>We design for conversions.</p>
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--secondary)' }}>Simple Process</h3>
                        <p style={{ color: 'var(--text-muted)' }}>No tech jargon, just results.</p>
                    </div>
                </div>

                <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                    <Button href="/contact" variant="primary">Talk to Us</Button>
                </div>
            </div>
        </div>
    );
}
