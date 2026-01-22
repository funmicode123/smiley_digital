import WorkCard from "@/components/WorkCard";
import Button from "@/components/Button";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Our Work | Smiley Digital Agency",
    description: "See examples of websites we've built for local businesses. Mobile-friendly, fast, and conversion-focused.",
};

export default function WorkPage() {
    const projects = [
        {
            title: "Classic Barbershop",
            category: "Local Business",
            imageUrl: "https://placehold.co/600x400/171717/FFF?text=Barbershop+Website",
        },
        {
            title: "Green Leaf Bistro",
            category: "Restaurant",
            imageUrl: "https://placehold.co/600x400/2A9D8F/FFF?text=Restaurant+Website",
        },
        {
            title: "Modern Real Estate",
            category: "Real Estate",
            imageUrl: "https://placehold.co/600x400/FCA311/FFF?text=Real+Estate+Website",
        },
        {
            title: "City Dental Clinic",
            category: "Healthcare",
            imageUrl: "https://placehold.co/600x400/007bff/FFF?text=Dental+Website",
        },
    ];

    return (
        <div className="container section">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontFamily: 'var(--font-outfit)', color: 'var(--secondary)' }}>
                    Our Recent Work
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
                    We take pride in building beautiful, functional websites that help our clients grow.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem' }}>
                {projects.map((project, index) => (
                    <WorkCard
                        key={index}
                        title={project.title}
                        category={project.category}
                        imageUrl={project.imageUrl}
                    />
                ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '5rem', padding: '3rem', backgroundColor: 'var(--secondary)', borderRadius: 'var(--radius-lg)', color: 'white' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Want a website like these?</h2>
                <p style={{ marginBottom: '2rem', color: '#e2e8f0' }}>Let's discuss your project and how we can help you succeed online.</p>
                <Button href="/contact" variant="primary">Start a Project</Button>
            </div>
        </div>
    );
}
