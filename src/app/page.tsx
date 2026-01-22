import Link from "next/link";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import WorkCard from "@/components/WorkCard";
import Button from "@/components/Button";

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Services Overview */}
      <section className="section" style={{ backgroundColor: 'var(--background-alt)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontFamily: 'var(--font-outfit)', color: 'var(--secondary)' }}>
              Our Services
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
              Everything you need to grow your business online.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <ServiceCard
              title="Business Website Design"
              description="A professional, mobile-friendly website that builds trust and showcases your services to local customers."
              features={["5-Page Custom Design", "Mobile Responsive", "SEO Friendly", "Contact Form"]}
              href="/services"
            />
            <ServiceCard
              title="Website Redesign"
              description="Have an old website? We'll give it a modern makeover to improve speed, look, and customer conversions."
              features={["Modern UI/UX", "Faster Load Speed", "Mobile Optimization", "Better SEO"]}
              href="/services"
            />
            <ServiceCard
              title="Maintenance & Support"
              description="Never worry about updates, security, or backups. We handle the technical stuff so you can focus on business."
              features={["Weekly Backups", "Security Updates", "Content Changes", "Priority Support"]}
              href="/services"
            />
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Button href="/services" variant="outline">View All Services</Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontFamily: 'var(--font-outfit)', color: 'var(--secondary)' }}>
              Why Local Businesses Trust Us
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div style={{ padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🚀</div>
              <h3 style={{ marginBottom: '0.5rem', fontFamily: 'var(--font-outfit)' }}>Fast Turnaround</h3>
              <p style={{ color: 'var(--text-muted)' }}>Get your website up and running in just 2 weeks.</p>
            </div>
            <div style={{ padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📱</div>
              <h3 style={{ marginBottom: '0.5rem', fontFamily: 'var(--font-outfit)' }}>Mobile First</h3>
              <p style={{ color: 'var(--text-muted)' }}>Designs that look perfect on every phone and tablet.</p>
            </div>
            <div style={{ padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>💬</div>
              <h3 style={{ marginBottom: '0.5rem', fontFamily: 'var(--font-outfit)' }}>Friendly Support</h3>
              <p style={{ color: 'var(--text-muted)' }}>We are always just a WhatsApp message away.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Work Preview */}
      <section className="section" style={{ backgroundColor: 'var(--background-alt)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontFamily: 'var(--font-outfit)', color: 'var(--secondary)' }}>
              Recent Projects
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
              See how we've helped other businesses.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <WorkCard
              title="Classic Barbershop"
              category="Local Business"
              imageUrl="https://placehold.co/600x400/171717/FFF?text=Barbershop+Website"
              href="/work"
            />
            <WorkCard
              title="Green Leaf Bistro"
              category="Restaurant"
              imageUrl="https://placehold.co/600x400/2A9D8F/FFF?text=Restaurant+Website"
              href="/work"
            />
            <WorkCard
              title="Modern Real Estate"
              category="Real Estate"
              imageUrl="https://placehold.co/600x400/FCA311/FFF?text=Real+Estate+Website"
              href="/work"
            />
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Button href="/work" variant="outline">View All Projects</Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ backgroundColor: 'var(--secondary)', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-outfit)', color: 'white' }}>
            Ready to get more customers online?
          </h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', color: '#e2e8f0', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Let's build a website that works as hard as you do.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Button href="/contact" variant="primary">Start Your Project</Button>
            <Button href="https://wa.me/1234567890" style={{ backgroundColor: 'transparent', border: '2px solid white', color: 'white' }}>
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
