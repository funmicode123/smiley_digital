import Button from "@/components/Button";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Services & Pricing | Smiley Digital Agency",
    description: "Affordable web design packages for local businesses. From simple websites to custom solutions. Check our pricing.",
};

/* Services Page Content */
export default function ServicesPage() {
    return (
        <div className="container section">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontFamily: 'var(--font-outfit)', color: 'var(--secondary)' }}>
                    Our Services & Pricing
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
                    Transparent pricing packages designed for local businesses. No hidden fees.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {/* Starter Package */}
                <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-outfit)', marginBottom: '0.5rem' }}>Starter</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '1.5rem' }}>₦250,000</div>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Perfect for small businesses establishing their first online presence.</p>

                    <ul style={{ listStyle: 'none', marginBottom: '2rem', flexGrow: 1 }}>
                        {['5-Page Custom Website', 'Mobile Responsive Design', 'WhatsApp Integration', 'Contact Form', 'Google Maps Integration', 'Basic SEO Setup', '2 Weeks Delivery'].map((item, i) => (
                            <li key={i} style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ color: 'var(--accent-green)', marginRight: '0.5rem', fontWeight: 'bold' }}>✓</span> {item}
                            </li>
                        ))}
                    </ul>
                    <Button href="/contact" variant="outline" style={{ width: '100%' }}>Choose Starter</Button>
                </div>

                {/* Growth Package */}
                <div style={{ border: '2px solid var(--primary)', borderRadius: 'var(--radius-lg)', padding: '2rem', display: 'flex', flexDirection: 'column', position: 'relative', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                    <div style={{ position: 'absolute', top: '-12px', right: '2rem', background: 'var(--primary)', color: 'white', padding: '0.25rem 1rem', borderRadius: '20px', fontSize: '0.875rem', fontWeight: 'bold' }}>Most Popular</div>
                    <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-outfit)', marginBottom: '0.5rem' }}>Growth</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '1.5rem' }}>₦500,000</div>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>For growing businesses that need more features and control.</p>

                    <ul style={{ listStyle: 'none', marginBottom: '2rem', flexGrow: 1 }}>
                        {['Everything in Starter', 'Admin Dashboard (CMS)', 'Booking/Contact Management', 'Advanced Analytics Setup', 'Performance Optimization', 'Social Media Integration', '3-4 Weeks Delivery'].map((item, i) => (
                            <li key={i} style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ color: 'var(--accent-green)', marginRight: '0.5rem', fontWeight: 'bold' }}>✓</span> {item}
                            </li>
                        ))}
                    </ul>
                    <Button href="/contact" variant="primary" style={{ width: '100%' }}>Choose Growth</Button>
                </div>

                {/* Pro Package */}
                <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-outfit)', marginBottom: '0.5rem' }}>Pro</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '1.5rem' }}>₦750,000+</div>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Custom solutions for established businesses with complex needs.</p>

                    <ul style={{ listStyle: 'none', marginBottom: '2rem', flexGrow: 1 }}>
                        {['Custom Features & Design', 'Payment Gateway (Paystack)', 'Multi-user Admin', 'E-commerce Functionality', 'Priority Support', 'Custom Integrations', 'Custom Timeline'].map((item, i) => (
                            <li key={i} style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center' }}>
                                <span style={{ color: 'var(--accent-green)', marginRight: '0.5rem', fontWeight: 'bold' }}>✓</span> {item}
                            </li>
                        ))}
                    </ul>
                    <Button href="/contact" variant="outline" style={{ width: '100%' }}>Contact for Quote</Button>
                </div>
            </div>

            {/* Monthly Retainer */}
            <div style={{ marginTop: '4rem', padding: '3rem', backgroundColor: 'var(--background-alt)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
                <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-outfit)', marginBottom: '1rem' }}>Peace of Mind Maintenance</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
                    Keep your website secure, fast, and up-to-date without lifting a finger. Starts at <strong>₦25,000/month</strong>.
                </p>
                <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span>🛡️</span> Security Updates</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span>🔄</span> Weekly Backups</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span>📝</span> Content Updates</div>
                </div>
                <Button href="/contact" variant="primary">Add Maintenance</Button>
            </div>
        </div>
    );
}
