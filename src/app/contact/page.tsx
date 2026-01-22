import ContactForm from "@/components/ContactForm";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us | Smiley Digital Agency",
    description: "Get in touch for a free consultation. WhatsApp us or fill out our contact form.",
};

export default function ContactPage() {
    return (
        <div className="container section">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontFamily: 'var(--font-outfit)', color: 'var(--secondary)' }}>
                    Get in Touch
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                    Ready to grow your business? Fill out the form below or chat with us on WhatsApp.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                <div>
                    <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', fontFamily: 'var(--font-outfit)', color: 'var(--secondary)' }}>
                        Contact Information
                    </h2>

                    <div style={{ marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>WhatsApp</h3>
                        <p style={{ fontSize: '1.1rem' }}>+123 456 7890</p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Available 9am - 5pm, Mon-Fri</p>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>Email</h3>
                        <p style={{ fontSize: '1.1rem' }}>hello@smileydigital.com</p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>We typically reply within 24 hours</p>
                    </div>

                    <div style={{ padding: '2rem', backgroundColor: 'var(--background-alt)', borderRadius: 'var(--radius-lg)' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Ready to start?</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
                            Book a free 15-minute discovery call to discuss your project needs.
                        </p>
                        <a href="https://wa.me/1234567890" style={{ fontWeight: 'bold', color: 'var(--primary)', textDecoration: 'underline' }}>
                            Book a Consultation &rarr;
                        </a>
                    </div>
                </div>

                <div>
                    <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', fontFamily: 'var(--font-outfit)', color: 'var(--secondary)' }}>
                        Send us a Message
                    </h2>
                    <ContactForm />
                </div>
            </div>
        </div>
    );
}
